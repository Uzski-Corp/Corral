import type { Metadata } from "next";
import { viewTitle } from "@/lib/appPath";

export const metadata: Metadata = { title: viewTitle("contacts") };

/** URL and document title. The shell stays mounted in the /app layout. */
export default function Page() {
  return null;
}
