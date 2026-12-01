import type { Metadata } from "next";
import { OnboardingScreen } from "@/components/session/OnboardingScreen";

export const metadata: Metadata = { title: "Set up your workspace" };

/** /onboarding — four steps, then the app. Review states: ?step=1…4 · ?skipped=3,4 · ?crawl=done */
export default async function OnboardingPage({ searchParams }: PageProps<"/onboarding">) {
  const q = await searchParams;
  const one = (k: string) => { const v = q[k]; return Array.isArray(v) ? v[0] : v; };
  const step = Math.min(4, Math.max(1, Number(one("step")) || 1));
  const skipped = (one("skipped") ?? "").split(",").map(Number).filter((n) => (n === 3 || n === 4) && n < step);
  return <OnboardingScreen key={`${step}-${skipped.join()}`} initialStep={step} skipped={skipped} crawl={one("crawl") === "done" ? "done" : "idle"} />;
}
