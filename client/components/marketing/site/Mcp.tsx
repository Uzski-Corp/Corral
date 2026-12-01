import { CanonDoc } from "./Canon";

const TOC = [
  { id: "status", label: "Status" },
  { id: "access", label: "How access is planned" },
  { id: "tools", label: "Planned tools" },
  { id: "guardrails", label: "Guardrails" },
  { id: "clients", label: "Planned clients" },
];

const TOOLS: [string, string][] = [
  ["search_companies", "Find companies by fit, country, industry or stage"],
  ["get_company", "One company with contacts and fit"],
  ["update_lead_status", "Move a contact status with a note"],
  ["list_segments / create_segment", "Saved segments"],
  ["list_sequences / enroll_in_sequence", "Sequences. Enroll does not send"],
  ["list_threads / get_thread", "Unibox"],
  ["draft_reply", "Draft from knowledge, and wait in Unibox"],
  ["send_reply", "Send a saved draft. Signed-in only. Keys cannot send"],
  ["search_knowledge / add_knowledge_source", "Knowledge base"],
  ["explain_fit / score_company", "Fit explanation and scoring"],
];

export function McpPage() {
  return (
    <CanonDoc
      page="mcp"
      kicker="Product"
      title="MCP"
      updated="Last updated 30 November 2026"
      lede="Corral will expose workspace tools over MCP so clients such as Cursor, Claude and VS Code can search companies, read knowledge and draft replies with your scopes. The server is not live yet."
      toc={TOC}
    >
      <section id="status">
        <h2>Status</h2>
        <p className="canon-pill">Coming soon</p>
        <p>In the app you can manage API key and MCP connection records. The API does not expose a functioning MCP server yet. Public MCP access is not required to start using Corral.</p>
      </section>
      <section id="access">
        <h2>How access is planned</h2>
        <p>When the server is live, the planned transport is Streamable HTTP. People and AI clients are planned to authenticate with OAuth 2.1. Jobs are planned to use Bearer API keys.</p>
        <p>Key prefixes are designed as crl_live_ and crl_test_. Test key availability, the host URL and rate limits will be published here when the server is live.</p>
      </section>
      <section id="tools">
        <h2>Planned tools</h2>
        <p>These tools are planned for the MCP server. They are not available yet.</p>
        <table className="canon-tools">
          <thead>
            <tr>
              <th>Tool</th>
              <th>Intent</th>
            </tr>
          </thead>
          <tbody>
            {TOOLS.map(([tool, intent]) => (
              <tr key={tool}>
                <td>{tool}</td>
                <td>{intent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section id="guardrails">
        <h2>Guardrails</h2>
        <p>API keys can draft. Only a signed-in person can send. Planned errors include insufficient scope, a key that cannot send, and rate limiting.</p>
      </section>
      <section id="clients">
        <h2>Planned clients</h2>
        <p>Cursor, Claude Code, Claude, VS Code and other MCP clients over HTTP are planned. Connection instructions will be published when the server is live.</p>
      </section>
    </CanonDoc>
  );
}
