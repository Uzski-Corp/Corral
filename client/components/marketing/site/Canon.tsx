import type { ReactNode } from "react";
import Link from "next/link";
import { Mark } from "@/components/app/icons";
import { editorialFont } from "../landing-v/editorial-font";
import { ROUTES, SITE_URL } from "@/lib/marketing/site";
import { CanonToc } from "./CanonToc";
import "./canon.css";

const HOME = SITE_URL;
const YEAR = 2026;

export type CanonPageId = "mcp" | "security" | "changelog" | "terms" | "privacy";

const PAGES: { id: CanonPageId; label: string; href: string }[] = [
  { id: "mcp", label: "MCP", href: ROUTES.mcp },
  { id: "security", label: "Security", href: ROUTES.security },
  { id: "changelog", label: "Changelog", href: ROUTES.changelog },
  { id: "terms", label: "Terms", href: ROUTES.terms },
  { id: "privacy", label: "Privacy", href: ROUTES.privacy },
];

function Brand() {
  return (
    <a className="canon-brand" href={HOME}>
      <Mark size={22} />
      <span>Corral</span>
    </a>
  );
}

export function CanonShell({ current, children }: { current?: CanonPageId; children: ReactNode }) {
  const here = PAGES.find((page) => page.id === current)?.href;
  return (
    <div className={`canon ${editorialFont.variable}`}>
      <header className="canon-top">
        <div className="canon-pad">
          <div className="canon-inner">
            <div className="canon-bar">
              <div className="canon-bar-left">
                <Brand />
                <nav className="canon-nav" aria-label="Pages">
                  {PAGES.map((page) => (
                    <Link key={page.id} href={page.href} className={page.id === current ? "is-current" : undefined} aria-current={page.id === current ? "page" : undefined}>{page.label}</Link>
                  ))}
                </nav>
              </div>
              <Link className="c-btn c-btn--base" href={ROUTES.signIn}>Sign in</Link>
            </div>
            <nav className="canon-mnav" aria-label="Pages">
              {PAGES.map((page) => (
                <Link key={page.id} href={page.href} className={page.id === current ? "is-current" : undefined} aria-current={page.id === current ? "page" : undefined}>{page.label}</Link>
              ))}
            </nav>
          </div>
        </div>
      </header>
      <main className="canon-main" id="main">{children}</main>
      <footer className="canon-foot">
        <div className="canon-pad">
          <div className="canon-inner">
            <div className="canon-foot-top">
              <Brand />
              <nav className="canon-foot-links" aria-label="Site">
                {PAGES.map((page) => (
                  <Link key={page.id} href={page.href} className={page.href === here ? "is-current" : undefined} aria-current={page.href === here ? "page" : undefined}>{page.label}</Link>
                ))}
              </nav>
            </div>
            <p className="canon-copy">© {YEAR} Corral. Made in Nairobi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const SWITCH = [
  { id: "terms" as const, label: "Terms of Service", href: ROUTES.terms },
  { id: "privacy" as const, label: "Privacy Policy", href: ROUTES.privacy },
];

export function CanonArticle({
  doc, title, lede, sections,
}: {
  doc: "terms" | "privacy";
  title: string;
  lede: string;
  sections: { id: string; title: string; body: ReactNode }[];
}) {
  const order = doc === "privacy" ? [...SWITCH].reverse() : SWITCH;
  return (
    <CanonShell current={doc}>
      <div className="canon-legal canon-pad">
        <div className="canon-grid canon-inner">
          <CanonToc items={sections.map((section) => ({ id: section.id, label: section.title }))} />
          <div className="canon-head">
            <div className="canon-switch">
              {order.map((item) => (
                <Link key={item.id} href={item.href} className={item.id === doc ? "is-current" : undefined} aria-current={item.id === doc ? "page" : undefined}>{item.label}</Link>
              ))}
            </div>
            <p className="canon-k">Legal</p>
            <h1>{title}</h1>
            <p className="canon-updated">Last updated 30 November 2026</p>
            <p className="canon-lede">{lede}</p>
          </div>
          <div className="canon-body">
            {sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2>{section.title}</h2>
                {section.body}
              </section>
            ))}
            <p className="canon-note">This page is a design draft for layout and wording review. It is not counsel-approved legal text.</p>
          </div>
        </div>
      </div>
    </CanonShell>
  );
}

export function CanonDoc({
  page, kicker, title, updated, lede, toc, children,
}: {
  page: CanonPageId;
  kicker: string;
  title: string;
  updated?: string;
  lede: string;
  toc: { id: string; label: string }[];
  children: ReactNode;
}) {
  return (
    <CanonShell current={page}>
      <div className="canon-legal canon-pad">
        <div className="canon-grid canon-inner">
          <CanonToc items={toc} />
          <div className="canon-head">
            <p className="canon-k">{kicker}</p>
            <h1>{title}</h1>
            {updated ? <p className="canon-updated">{updated}</p> : null}
            <p className="canon-lede">{lede}</p>
          </div>
          <div className="canon-body">{children}</div>
        </div>
      </div>
    </CanonShell>
  );
}

export function CanonNotFound() {
  return (
    <CanonShell>
      <div className="canon-pad" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div className="canon-err canon-inner">
          <p className="canon-err-k">404</p>
          <h1>This page isn&apos;t here.</h1>
          <p>The link may be out of date, or the page may have moved.</p>
          <a className="c-btn c-btn--lg c-btn--primary" href={HOME}>Go to the homepage</a>
        </div>
      </div>
    </CanonShell>
  );
}
