import Link from "next/link";
import { ROUTES } from "@/lib/marketing/site";
import { CanonDoc } from "./Canon";

const TOC = [
  { id: "overview", label: "Overview" },
  { id: "access", label: "Sign-in and access" },
  { id: "isolation", label: "Workspace isolation" },
  { id: "store", label: "What we store" },
  { id: "sending", label: "Sending and drafts" },
  { id: "infrastructure", label: "Encryption and infrastructure" },
  { id: "providers", label: "Providers" },
  { id: "report", label: "Reporting a vulnerability" },
  { id: "contact", label: "Contact" },
];

export function SecurityPage() {
  return (
    <CanonDoc
      page="security"
      kicker="Trust"
      title="Security"
      updated="Last updated 30 November 2026"
      lede="Corral keeps each workspace's data separate and limits what automated systems can send in your name."
      toc={TOC}
    >
      <section id="overview">
        <h2>Overview</h2>
        <p>Corral is a workspace for product knowledge, companies, contacts and conversations, operated by Uzski Corp. Each workspace is kept separate from the others. Drafts wait for your approval. API keys can draft. They cannot send.</p>
      </section>
      <section id="access">
        <h2>Sign-in and access</h2>
        <p>People sign in with WorkOS, using hosted OAuth or an email code. Sessions use sealed cookies. Browser requests that write data need an allowed origin.</p>
        <p>You are responsible for activity in workspaces you own or are invited to, and for keeping login details safe.</p>
      </section>
      <section id="isolation">
        <h2>Workspace isolation</h2>
        <p>Requests run with transaction-local organisation context. Postgres row-level security runs under an unprivileged database role, so one workspace cannot read another workspace&apos;s data through the application path.</p>
      </section>
      <section id="store">
        <h2>What we store</h2>
        <p>Product knowledge, companies, contacts, conversations, billing records and AI run state live in Postgres, with pgvector used for search. Original knowledge uploads are stored in Postgres. Cloudflare R2 may hold workspace or profile images when that feature is enabled. Background jobs use Redis.</p>
        <p>See the <Link href={ROUTES.privacy}>Privacy Policy</Link> for how we use and retain personal information.</p>
      </section>
      <section id="sending">
        <h2>Sending and drafts</h2>
        <p>Replies are drafts until you act. Demo sending, where available, uses an allowlisted AutoSend path. Customer mailbox connections are not implemented yet. The product is designed with a 10-second undo window for demo sends. API keys can draft. Only a signed-in person can send.</p>
      </section>
      <section id="infrastructure">
        <h2>Encryption and infrastructure</h2>
        <p>We use organisational and technical measures designed to protect workspace data, including the access controls and isolation described above. Traffic to Corral is served over HTTPS.</p>
        <p>We have not yet published a completed description of encryption at rest, or a confirmed production data region. Those details will be added here when they are confirmed.</p>
      </section>
      <section id="providers">
        <h2>Providers</h2>
        <p>These companies appear in the current architecture. They process data only as needed to provide their part of the service:</p>
        <ul>
          <li>WorkOS, for sign-in</li>
          <li>Paddle, for billing after the trial</li>
          <li>AutoSend, for allowlisted demo email</li>
          <li>ThriveVAS</li>
          <li>Cloudflare R2, for optional images</li>
          <li>OpenAI, via the Pi service, for model inference</li>
        </ul>
        <p>A formal subprocessor list, including regions, will be published here once it is confirmed. We do not sell your content.</p>
      </section>
      <section id="report">
        <h2>Reporting a vulnerability</h2>
        <p>If you believe you have found a security issue in Corral, email <a href="mailto:hello@uzskicorp.agency">hello@uzskicorp.agency</a> with enough detail for us to understand and reproduce it. Please do not use a public channel for an unfixed vulnerability.</p>
        <p>We do not currently publish a paid bug bounty or a dedicated security disclosure address.</p>
      </section>
      <section id="contact">
        <h2>Contact</h2>
        <p>For security questions, email <a href="mailto:hello@uzskicorp.agency">hello@uzskicorp.agency</a>. Uzski Corp operates Corral from Nairobi, Kenya.</p>
      </section>
    </CanonDoc>
  );
}
