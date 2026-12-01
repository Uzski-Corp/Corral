import type { Metadata } from "next";
import { NotFoundBody } from "@/components/marketing/site/NotFound";

export const metadata: Metadata = { title: "Not found", robots: { index: false } };

export default function NotFound() {
  return <NotFoundBody />;
}
