import { CanonShell } from "./Canon";

const CHANGES = [
  ["Workspaces and sign-in", "Create a workspace, sign in with WorkOS, and start a 7-day trial with no card. Paid plans bill monthly through Paddle."],
  ["Product knowledge", "Add your site, deck or files. Corral stores them as searchable product knowledge."],
  ["Companies and contacts", "Import or add companies and people, and review why a company looks like a fit. Discovery is an early preview. Automatic completion is not finished yet."],
  ["Drafts and Unibox", "Prepare outreach, review replies in Unibox, and keep sending under your control. Demo sending uses an allowlisted path. Customer mailbox sending is not implemented."],
  ["API keys", "Keys can draft. They cannot send."],
];

export function ChangelogPage() {
  return (
    <CanonShell current="changelog">
      <div className="canon-legal canon-pad">
        <div className="canon-clog canon-inner">
          <div className="canon-clog-filters canon-head">
            <p className="canon-k">Product</p>
            <h1>Changelog</h1>
            <p className="canon-lede">Notable changes to Corral. This list starts with the current preview.</p>
            <div className="canon-filters" aria-label="Filter changes">
              <span className="is-current">All</span>
              <span>New</span>
              <span>Improved</span>
              <span>Fixed</span>
            </div>
          </div>
          <div className="canon-clog-rail">
            <p className="canon-release-ver">Preview</p>
            <p className="canon-release-date">30 November 2026</p>
          </div>
          <div className="canon-clog-body canon-body">
            {CHANGES.map(([title, body]) => (
              <article className="canon-change" key={title}>
                <span className="canon-tag canon-tag--new">New</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
            <p className="canon-note">Automatic discovery completion, customer mailbox sending and a live MCP server are not part of this preview. This list is a design draft of the current product, not a numbered production release history.</p>
          </div>
        </div>
      </div>
    </CanonShell>
  );
}
