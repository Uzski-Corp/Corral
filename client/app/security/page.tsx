import type { Metadata } from "next";
import { openGraphFor } from "@/lib/marketing/seo";
import { ROUTES } from "@/lib/marketing/site";
import "@/components/marketing/site/styles";
import { SecurityPage } from "@/components/marketing/site/Security";

export const metadata: Metadata = {
  title: "Security",
  description: "Corral keeps each workspace's data separate and limits what automated systems can send in your name.",
  alternates: { canonical: ROUTES.security },
  openGraph: openGraphFor(ROUTES.security),
};
export default function Page() { return <SecurityPage />; }
