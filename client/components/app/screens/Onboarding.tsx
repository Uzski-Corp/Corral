"use client";
/* Workspace onboarding, from the Doop app flow: workspace, product, site, teammates.
   Site and teammates can be skipped. Open Corral, Skip on the last step, and Save and exit go to the app. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Receipt, Receipts, cx } from "../primitives";
import { Icon, Mark } from "../icons";
import { FormField, Select, Switch, TextInput, Textarea } from "../Form";
import { Spinner } from "../States";
import { ToastProvider, useToast } from "../Toaster";

export const STEPS = [
  { n: 1, id: "workspace", title: "Name your workspace", short: "Workspace", required: true },
  { n: 2, id: "product", title: "Add your first product", short: "First product", required: true },
  { n: 3, id: "site", title: "Let Corral read your site", short: "Your site" },
  { n: 4, id: "team", title: "Invite your teammates", short: "Teammates" },
] as const;

const HOST = "corral.uzskicorp.agency";
const PAGES: [string, string][] = [["coldtrace.io", "home"], ["/product", "4 sensor models"], ["/pricing", "3 plans"], ["/customers", "2 case studies"], ["/blog", "11 posts"], ["/docs/alerts", "alerting rules"], ["/about", "team of 14, Nairobi"]];
const PAINS = ["Spoilage from doors left open", "No alert until the morning check", "Paper temperature logs for audits", "Insurance claims without evidence"];

export type SitePage = { path: string; title: string };
export type OnboardingSeed = {
  name: string; slug: string; tz: string; team: string; product: string; pitch: string; site: string;
  logoUrl: string | null; pages: SitePage[]; highlights: string[]; invites: [string, string][];
};
export type OnboardingSnap = {
  name: string; slug: string; tz: string; team: string; product: string; pitch: string; site: string;
  invites: [string, string][]; skipped: number[]; complete: boolean;
};
/** Live setup talks to the API. Absent, the screen is the design-review sample. */
export type OnboardingLive = {
  seed: OnboardingSeed;
  onLogo: (file: File) => Promise<{ url: string } | { error: string }>;
  onReadSite: (url: string) => Promise<{ pages: SitePage[]; highlights: string[] } | { error: string }>;
  onSave: (snap: OnboardingSnap) => Promise<string | null>;
};

export type OnboardingProps = {
  initialStep?: number; initialDone?: number[]; skipped?: number[]; crawl?: "idle" | "done";
  /** Called just before leaving for /app ("Save and exit", "Skip for now" on the last step, or "Open Corral"). */
  onExit?: () => void;
  live?: OnboardingLive;
};
export function Onboarding(p: OnboardingProps) { return <ToastProvider><Flow {...p} /></ToastProvider>; }

function bare(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function Flow({ initialStep = 1, initialDone, skipped: sk0 = [], crawl: crawl0 = "idle", onExit, live }: OnboardingProps) {
  const router = useRouter();
  const toast = useToast();
  const demo = !live;
  const seed = live?.seed;
  const start = Math.min(4, Math.max(1, initialStep));
  const logoRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(start);
  const [done, setDone] = useState<number[]>(() => initialDone ?? Array.from({ length: start - 1 }, (_, i) => i + 1).filter((n) => !sk0.includes(n)));
  const [skipped, setSkipped] = useState<number[]>(sk0.filter((n) => n === 3 || n === 4));
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState(seed?.name ?? (demo ? "ColdTrace" : ""));
  const [slug, setSlug] = useState(seed?.slug ?? (demo ? "coldtrace" : ""));
  const [tz, setTz] = useState(seed?.tz || "nbo");
  const [team] = useState(seed?.team || "small");
  const [nameErr, setNameErr] = useState(false);
  const [logoUrl, setLogoUrl] = useState<string | null>(seed?.logoUrl ?? null);
  const [product, setProduct] = useState(seed ? seed.product : start > 2 ? "ColdTrace Sensors" : "");
  const [pitch, setPitch] = useState(seed ? seed.pitch : start > 2 ? "Wireless temperature and door sensors that page the right person the minute a cold room drifts." : "");
  const [prodErr, setProdErr] = useState(false);
  const [site, setSite] = useState(seed ? bare(seed.site) : "coldtrace.io");
  const [pages, setPages] = useState<SitePage[]>(seed?.pages ?? []);
  const siteSeen = crawl0 === "done" || (start > 3 && !sk0.includes(3));
  const [highlights, setHighlights] = useState<string[]>(seed?.highlights?.length ? seed.highlights : demo && siteSeen ? PAINS : []);
  const [read, setRead] = useState(siteSeen ? PAGES.length : 0);
  const [crawling, setCrawling] = useState(false);
  const [reading, setReading] = useState(false);
  const [siteErr, setSiteErr] = useState(false);
  const [siteMsg, setSiteMsg] = useState<string | null>(null);
  const [invites, setInvites] = useState<[string, string][]>(seed ? (seed.invites.length ? seed.invites : [["", "member"]]) : [["amina@coldtrace.io", "member"], ["joseph@coldtrace.io", "admin"]]);
  const [domainJoin, setDomainJoin] = useState(true);

  useEffect(() => {
    if (!crawling) return;
    if (read >= PAGES.length) {
      const t = setTimeout(() => { setCrawling(false); if (demo) setHighlights((h) => (h.length ? h : PAINS)); }, 0);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setRead((r) => r + 1), 520);
    return () => clearTimeout(t);
  }, [crawling, read, demo]);

  const snap = (skippedNow: number[], complete: boolean): OnboardingSnap => ({
    name, slug, tz, team, product, pitch, site, invites, skipped: skippedNow, complete,
  });
  const save = async (skippedNow: number[], complete: boolean) => {
    if (!live) return true;
    setSaving(true);
    const message = await live.onSave(snap(skippedNow, complete));
    setSaving(false);
    if (message) { toast({ tone: "error", children: message }); return false; }
    return true;
  };
  const finish = async (n: number, how: "done" | "skip") => {
    const nextDone = how === "done" ? [...new Set([...done, n])] : done.filter((x) => x !== n);
    const nextSkipped = how === "skip" ? [...new Set([...skipped, n])] : skipped.filter((x) => x !== n);
    if (!(await save(nextSkipped, false))) return false;
    setDone(nextDone);
    setSkipped(nextSkipped);
    setStep(n + 1);
    return true;
  };
  const leave = async (skippedNow: number[]) => {
    if (!(await save(skippedNow, true))) return;
    onExit?.();
    router.push("/app");
  };
  const exit = () => leave(skipped);
  const openCorral = () => leave(skipped.filter((x) => x !== 4));
  const skip = async () => {
    const nextSkipped = [...new Set([...skipped, step])];
    if (step === 4) { await leave(nextSkipped); return; }
    await finish(step, "skip");
  };
  const next = async () => {
    if (step === 1) { if (!name.trim()) { setNameErr(true); return; } await finish(1, "done"); }
    else if (step === 2) { if (!product.trim()) { setProdErr(true); return; } await finish(2, "done"); }
    else await finish(step, "done");
  };
  const crawlDone = demo ? read >= PAGES.length && !crawling : pages.length > 0 && !reading;
  const host = site.trim().replace(/^https?:\/\//, "").split("/")[0];
  const domainLabel = demo ? "Anyone with an @coldtrace.io email can join" : host ? `Anyone with an @${host} email can join` : "Anyone with your company email can join";

  const body: Record<number, ReactNode> = {
    1: <>
      <FormField label="Workspace name" error={nameErr ? "Give the workspace a name. Most teams use the company name." : undefined}>
        <TextInput value={name} onChange={(e) => { setName(e.target.value); setNameErr(false); setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")); }} autoFocus />
      </FormField>
      <FormField label="Workspace URL" help="Teammates use this to find you. You can change it later."><TextInput prefix={`${HOST}/`} value={slug} onChange={(e) => setSlug(e.target.value)} /></FormField>
      <FormField label="Time zone" help="Used for your reports and run history.">
        <Select value={tz} onChange={setTz} icon="globe" options={[{ value: "nbo", label: "Nairobi", meta: "UTC+3" }, { value: "lag", label: "Lagos", meta: "UTC+1" }, { value: "jnb", label: "Johannesburg", meta: "UTC+2" }, { value: "lon", label: "London", meta: "UTC+1" }, { value: "nyc", label: "New York", meta: "UTC−4" }]} />
      </FormField>
      <FormField label="Workspace image" optional help="Optional. PNG or JPEG up to 2 MB.">
        <div className="s-inline">
          {logoUrl ? <img src={logoUrl} alt="" className="s-logo" width={36} height={36} /> : <span className="s-logo s-logo--empty" aria-hidden="true"><Icon name="building" /></span>} {/* eslint-disable-line @next/next/no-img-element -- logo host is the configured R2 domain */}
          <button type="button" className="s-drop" onClick={() => logoRef.current?.click()}><Icon name="upload" /><span><span className="c-strong">{logoUrl ? "Replace logo" : "Upload logo"}</span></span></button>
          <input ref={logoRef} type="file" accept="image/png,image/jpeg,image/gif,image/webp" hidden aria-label="Workspace image file" onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            if (!live) { setLogoUrl(URL.createObjectURL(file)); return; }
            void live.onLogo(file).then((r) => { if ("url" in r) setLogoUrl(r.url); else toast({ tone: "error", children: r.error }); });
          }} />
        </div>
      </FormField>
    </>,
    2: <>
      <FormField label="Product name" error={prodErr ? "Name the thing you sell. Corral scores every company against it." : undefined}>
        <TextInput value={product} placeholder={demo ? "ColdTrace Sensors" : "Product name"} onChange={(e) => { setProduct(e.target.value); setProdErr(false); }} autoFocus />
      </FormField>
      <FormField label="What it does, in one sentence" help="Plain words work best. Corral quotes this back in drafts.">
        <Textarea rows={2} value={pitch} placeholder="Wireless temperature and door sensors that page the right person the minute a cold room drifts." onChange={(e) => setPitch(e.target.value)} />
      </FormField>
      <FormField label="Pitch deck or rate card" optional help="PDF up to 20 MB. Corral pulls pains, proof and objections from it.">
        <button type="button" className="s-drop"><Icon name="upload" /><span><span className="c-strong">Drop a PDF</span> or choose a file</span></button>
      </FormField>
      <p className="s-note">Selling more than one thing? Add the rest from Knowledge after setup. Each product gets its own fit score.</p>
    </>,
    3: <>
      <FormField label="Your site" error={siteErr ? (siteMsg ?? "We couldn’t reach that address. Check the spelling, or skip and add pages later.") : undefined}
        help={!siteErr ? "Corral reads public pages only, and never logs in." : undefined}>
        <div className="s-inline">
          <TextInput prefix="https://" value={site} onChange={(e) => { setSite(e.target.value); setSiteErr(false); setSiteMsg(null); if (!demo) { setPages([]); setHighlights([]); } }} disabled={crawling || reading} />
          <Button size="lg" variant={crawlDone ? "default" : "ink"} disabled={crawling || reading} onClick={() => {
            if (!/\.[a-z]{2,}$/i.test(site.trim())) { setSiteErr(true); setSiteMsg(null); return; }
            if (!live) { setRead(0); setHighlights([]); setCrawling(true); return; }
            setReading(true); setSiteErr(false); setSiteMsg(null);
            void live.onReadSite(site.trim()).then((r) => {
              setReading(false);
              if ("error" in r) { setSiteErr(true); setSiteMsg(r.error); setPages([]); setHighlights([]); return; }
              setPages(r.pages); setHighlights(r.highlights);
            });
          }}>
            {(crawling || reading) ? <><Spinner />Reading</> : crawlDone ? <><Icon name="refresh" />Read again</> : "Read my site"}</Button>
        </div>
      </FormField>
      {demo && (crawling || read > 0) && (
        <div className="s-crawl">
          <div className="s-crawl__top"><span className="c-strong">{crawlDone ? `Fetched ${site}` : `Reading ${site}`}</span><span className="c-faint c-num">{read} of {PAGES.length} pages</span></div>
          <span className="s-meter" aria-hidden="true">{Array.from({ length: 20 }, (_, i) => <i key={i} className={i < Math.round((read / PAGES.length) * 20) ? "on" : undefined} />)}</span>
          <Receipts>{PAGES.slice(0, read).map(([u, m], i) => <Receipt key={u} live={i === read - 1 && crawling} meta={m}>Read {u}</Receipt>)}</Receipts>
          {crawlDone && <div className="s-found"><span className="c-rail__label">Pains it solves</span><div className="s-chips">{highlights.map((x) => <span key={x} className="c-chip">{x}</span>)}</div></div>}
        </div>
      )}
      {!demo && (reading || pages.length > 0) && (
        <div className="s-crawl">
          <div className="s-crawl__top"><span className="c-strong">{reading ? `Reading ${site}` : `Fetched ${site}`}</span><span className="c-faint c-num">{reading ? "Fetching the public pages" : `${pages.length} public ${pages.length === 1 ? "page" : "pages"}`}</span></div>
          <Receipts>{pages.map((p) => <Receipt key={p.path} meta={p.title}>Read {p.path}</Receipt>)}</Receipts>
          {!reading && highlights.length > 0 && <div className="s-found"><span className="c-rail__label">Pains it solves</span><div className="s-chips">{highlights.map((x) => <span key={x} className="c-chip">{x}</span>)}</div></div>}
        </div>
      )}
      <p className="s-note">You can continue. The read finishes in the background and shows up in Runs.</p>
    </>,
    4: <>
      <div className="s-invites">{invites.map(([e, r], i) => (
        <div key={i} className="s-invite">
          <TextInput value={e} placeholder="name@company.com" icon="mail" onChange={(ev) => setInvites((l) => l.map((x, j) => (j === i ? [ev.target.value, x[1]] : x)))} aria-label={`Teammate ${i + 1} email`} />
          <Select value={r} width={132} onChange={(v) => setInvites((l) => l.map((x, j) => (j === i ? [x[0], v] : x)))} options={[{ value: "admin", label: "Admin" }, { value: "member", label: "Member" }, { value: "viewer", label: "Viewer" }]} />
        </div>))}
        <button type="button" className="s-link s-add" onClick={() => setInvites((l) => [...l, ["", "member"]])}><Icon name="plus" size={12} />Add another</button>
      </div>
      <Switch checked={domainJoin} onChange={setDomainJoin} label={domainLabel} description="You can turn this off in Settings." />
      <p className="s-note">Your 7-day trial starts when you open Corral. No card needed.</p>
    </>,
  };

  const meta = STEPS[step - 1];
  const tzLabel = { nbo: "Nairobi", lag: "Lagos", jnb: "Johannesburg", lon: "London", nyc: "New York" }[tz];
  const invited = invites.filter(([e]) => e).length;

  return (
    <div className="s-onb c-app">
      <aside className="s-onb__rail">
        <Link href="/" className="s-auth__brand"><Mark size={18} /><span>Corral</span></Link>
        <div className="s-onb__progress"><span className="c-strong">Set up {name || "your workspace"}</span><span className="c-faint c-num">{done.length} of 4 done{skipped.length ? ` · ${skipped.length} skipped` : ""}</span></div>
        <span className="s-meter s-meter--steps" aria-hidden="true">{STEPS.map((s) => <i key={s.n} className={cx(done.includes(s.n) && "on", skipped.includes(s.n) && "skip", step === s.n && "cur")} />)}</span>
        <ol className="s-steps">
          {STEPS.map((s) => {
            const st = step === s.n ? "current" : done.includes(s.n) ? "done" : skipped.includes(s.n) ? "skipped" : "todo";
            const sub = st === "done" ? ({ 1: name, 2: product, 3: site, 4: invited ? `${invited} invited` : "Invited" } as Record<number, string>)[s.n]
              : st === "skipped" ? "Skipped" : "required" in s ? "Required" : "Optional";
            return (
              <li key={s.n}><button type="button" className={cx("s-step", `is-${st}`)} disabled={st === "todo"} onClick={() => setStep(s.n)} aria-current={st === "current" ? "step" : undefined}>
                <span className="s-step__n">{st === "done" ? <Icon name="check" size={12} /> : st === "skipped" ? <Icon name="arrow" size={11} /> : s.n}</span>
                <span className="s-step__t"><span>{s.short}</span><em>{sub}</em></span></button></li>
            );
          })}
        </ol>
        <div style={{ flex: 1 }} />
        <p className="s-onb__help">Stuck? <a href="#help">Book 15 minutes</a> with us, or press <span className="c-kbd">?</span></p>
      </aside>

      <main className="s-onb__main">
        <header className="s-onb__top">
          <span className="c-muted">Step {step} of 4</span>
          <span style={{ flex: 1 }} />
          <Button variant="quiet" onClick={() => void exit()}>Save and exit</Button>
        </header>
        <div className="s-onb__stage">
          <div className="s-onb__step" key={step}>
            <div className="s-onb__head"><h1>{meta.title}</h1><p>{({
              1: "Most teams use their company name. You can change it later.",
              2: "Corral scores companies and drafts replies against what you sell. Start with the product you pitch most.",
              3: "Corral reads your public pages to learn your services, proof and objections. It never logs in.",
              4: "They join as Members. You can do this later from Settings.",
            } as Record<number, string>)[step]}</p></div>
            <div className="s-onb__body">{body[step]}</div>
            <footer className="s-onb__foot">
              {step > 1 && <Button size="lg" onClick={() => setStep(step - 1)}><Icon name="back" />Back</Button>}
              <span style={{ flex: 1 }} />
              {!("required" in meta) && <Button size="lg" variant="quiet" onClick={() => void skip()}>Skip for now</Button>}
              <Button size="lg" variant="primary" onClick={() => void (step === 4 ? openCorral() : next())} disabled={saving}>
                {step === 4 ? "Open Corral" : "Continue"}{step === 4 && <Icon name="arrow" />}
              </Button>
            </footer>
          </div>
          <Preview name={name} slug={slug} tz={tzLabel} product={product} pitch={pitch} site={site} highlights={highlights} reading={reading || crawling} siteOn={demo ? read > 0 : pages.length > 0} skipped={skipped} logoUrl={logoUrl} />
        </div>
      </main>
    </div>
  );
}

function EmptyMark() {
  return <span className="s-logo s-logo--empty" aria-hidden="true"><Icon name="building" /></span>;
}

function Preview({ name, slug, tz, product, pitch, site, highlights, reading, siteOn, skipped, logoUrl }: {
  name: string; slug: string; tz?: string; product: string; pitch: string; site: string; highlights: string[];
  reading: boolean; siteOn: boolean; skipped: number[]; logoUrl: string | null;
}) {
  const row = (label: string, v: ReactNode, on: boolean) => (
    <div className={cx("s-know__row", !on && "is-empty")}><span className="c-rail__label">{label}</span><span>{on ? v : "Not yet"}</span></div>
  );
  const pains = highlights.slice(0, 3).join(", ");
  return (
    <aside className="s-know c-card" aria-label="What Corral knows so far">
      <div className="s-know__band"><Image src="/corral/or/range-wide.jpg" alt="" fill sizes="360px" loading="eager" fetchPriority="high" className="s-know__img" /><span className="s-know__tile">{logoUrl ? <img src={logoUrl} alt="" className="s-logo" width={36} height={36} /> : <EmptyMark />}</span></div> {/* eslint-disable-line @next/next/no-img-element -- logo host is the configured R2 domain */}
      <div className="s-know__body">
        <div><span className="c-strong" style={{ fontSize: 16 }}>{name || "Your workspace"}</span><br /><span className="c-mono">{HOST}/{slug}{tz ? ` · ${tz}` : ""}</span></div>
        {row("Product", <><span className="c-strong">{product}</span>{pitch && <span className="s-know__pitch">{pitch}</span>}</>, !!product)}
        {row("Site", reading ? <>Reading {site}</> : <>{site}</>, siteOn && !skipped.includes(3))}
        {row("Pains it solves", pains, !!pains)}
        <span className="c-faint" style={{ fontSize: 12 }}>This is what Corral works from. Nothing is sent until you approve it.</span>
      </div>
    </aside>
  );
}
