import type { Metadata } from "next";
import { openGraphFor } from "@/lib/marketing/seo";
import { ROUTES } from "@/lib/marketing/site";
import "@/components/marketing/site/styles";
import { McpPage } from "@/components/marketing/site/Mcp";

export const metadata: Metadata = {
  title: "MCP server",
  description: "Corral will expose workspace tools over MCP so clients such as Cursor, Claude and VS Code can search companies, read knowledge and draft replies with your scopes. The server is not live yet.",
  alternates: { canonical: ROUTES.mcp },
  openGraph: openGraphFor(ROUTES.mcp),
};
export default function Page() { return <McpPage />; }
