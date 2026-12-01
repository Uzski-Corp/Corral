// @vitest-environment node
import { NextRequest } from "next/server";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetConfigCache } from "@/lib/config";
import { config, proxy } from "./proxy";

const req = (path: string, cookies: Record<string, string> = {}) => {
  const r = new NextRequest(new URL(path, "http://localhost:3000"));
  for (const [k, v] of Object.entries(cookies)) r.cookies.set(k, v);
  return r;
};

afterEach(() => { vi.unstubAllEnvs(); resetConfigCache(); });

describe("proxy matcher", () => {
  it.each([["/", true], ["/app", true], ["/app/anything", true], ["/onboarding", true], ["/sign-in", true], ["/styleguide", true], ["/pricing", true], ["/_next/static/x.js", false], ["/api/waitlist", false], ["/corral/or/range-wide.jpg", false], ["/robots.txt", false]])("%s -> %s", (url, want) => {
    expect(unstable_doesMiddlewareMatch({ config, url })).toBe(want);
  });
});

describe("proxy with the app off (CORRAL_APP unset)", () => {
  const closed = (res: Response) => res.headers.get("x-middleware-rewrite");

  it.each(["/app", "/app/companies", "/sign-in", "/onboarding", "/styleguide", "/fenceline", "/v/4", "/legal/dpa", "/nope"])("%s is the 404", (path) => {
    expect(closed(proxy(req(path, { wos_session: "sealed", corral_onboarded: "1" })))).toBe("http://localhost:3000/_closed");
  });

  it("/", () => {
    expect(proxy(req("/")).headers.get("location")).toBe("http://localhost:3000/sign-in");
  });

  it.each(["/pricing", "/security", "/mcp", "/changelog", "/legal/terms", "/legal/privacy", "/terms", "/privacy", "/pricing/"])("%s opens", (path) => {
    const res = proxy(req(path));
    expect(closed(res)).toBeNull();
    expect(res.headers.get("x-middleware-next")).toBe("1");
  });

  it("keeps the app in the design-review build", () => {
    vi.stubEnv("NEXT_PUBLIC_DESIGN_REVIEW", "1");
    resetConfigCache();
    expect(closed(proxy(req("/app")))).toBeNull();
  });
});

describe("proxy with the app on", () => {
  beforeEach(() => vi.stubEnv("CORRAL_APP", "1"));

  it("redirects a signed-out /app visit to sign-in with the return path", () => {
    const res = proxy(req("/app/companies"));
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("http://localhost:3000/sign-in?next=%2Fapp%2Fcompanies");
  });

  it("lets a signed-in, onboarded user through", () => {
    const res = proxy(req("/app", { wos_session: "sealed", corral_onboarded: "1" }));
    expect(res.headers.get("x-middleware-next")).toBe("1");
  });

  it("finishes the post-login redirect and clears the return cookie", () => {
    const res = proxy(req("/", { wos_session: "sealed", corral_onboarded: "1", corral_return_to: "/app/segments" }));
    expect(res.headers.get("location")).toBe("http://localhost:3000/app/segments");
    expect(res.cookies.get("corral_return_to")?.value).toBe("");
  });

  it("sends / to sign-in when signed out, and to the app when signed in", () => {
    expect(proxy(req("/")).headers.get("location")).toBe("http://localhost:3000/sign-in");
    expect(proxy(req("/", { corral_return_to: "/app" })).headers.get("location")).toBe("http://localhost:3000/sign-in");
    expect(proxy(req("/", { wos_session: "sealed", corral_onboarded: "1" })).headers.get("location")).toBe("http://localhost:3000/app");
    expect(proxy(req("/", { wos_session: "sealed" })).headers.get("location")).toBe("http://localhost:3000/onboarding");
  });

  it("uses the configured session cookie name", () => {
    vi.stubEnv("SESSION_COOKIE_NAME", "corral_session");
    resetConfigCache();
    expect(proxy(req("/onboarding", { wos_session: "sealed" })).status).toBe(307);
    expect(proxy(req("/onboarding", { corral_session: "sealed" })).headers.get("x-middleware-next")).toBe("1");
  });

  it("does nothing in the design-review build", () => {
    vi.stubEnv("NEXT_PUBLIC_DESIGN_REVIEW", "1");
    resetConfigCache();
    expect(proxy(req("/app")).headers.get("x-middleware-next")).toBe("1");
  });
});
