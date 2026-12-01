import { expect, test } from "./fixtures";

/** The sign-in page's "By continuing you agree to the Terms and Privacy Policy" links reach real pages (not #anchors). */
test("sign-in's Terms and Privacy links resolve to the legal pages", async ({ page }) => {
  await page.goto("/sign-in");
  for (const [name, href] of [["Terms", "/legal/terms"], ["Privacy Policy", "/legal/privacy"]] as const) {
    const link = page.getByRole("link", { name, exact: true });
    await expect(link).toHaveAttribute("href", href);
    const res = await page.request.get(href);
    expect(res.status(), href).toBe(200);
  }
  await page.getByRole("link", { name: "Terms", exact: true }).click();
  await expect(page).toHaveURL(/\/legal\/terms$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

/** ENG-87c: the real Terms and Privacy text in Bau's outline, the short addresses, and search rules while TODOs remain. */
test.describe("legal pages", () => {
  test("Terms and Privacy carry the real text", async ({ page }) => {
    await page.goto("/legal/terms");
    await expect(page.getByRole("heading", { level: 1, name: "Terms of Service" })).toBeVisible();
    for (const h of ["Agreement", "Sending email", "Your content", "Liability", "Governing law"])
      await expect(page.getByRole("heading", { level: 2, name: h })).toBeVisible();
    await expect(page.getByText(/agreement between you and Uzski Corp/)).toBeVisible();
    await expect(page.getByText("Outline, not the agreement.")).toHaveCount(0);

    await page.goto("/legal/privacy");
    await expect(page.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeVisible();
    for (const h of ["Who we are", "Information we collect", "How we share information", "Cookies and similar technologies", "Your rights"])
      await expect(page.getByRole("heading", { level: 2, name: h })).toBeVisible();
    await expect(page.getByText("We do not sell personal information.")).toBeVisible();
  });

  test("/terms and /privacy redirect to the /legal pages", async ({ page }) => {
    await page.goto("/terms");
    await expect(page).toHaveURL(/\/legal\/terms$/);
    await page.goto("/privacy");
    await expect(page).toHaveURL(/\/legal\/privacy$/);
  });

  test("they stay noindex and out of the sitemap while TODOs for Sean remain", async ({ page, request }) => {
    for (const path of ["/legal/terms", "/legal/privacy"]) {
      await page.goto(path);
      expect(await page.locator('meta[name="robots"]').getAttribute("content"), path).toMatch(/noindex/);
      await expect(page.getByText("This page is a design draft for layout and wording review. It is not counsel-approved legal text.")).toBeVisible();
    }
    const body = await (await request.get("/sitemap.xml")).text();
    expect(body).not.toContain("/legal/terms</loc>");
  });
});
