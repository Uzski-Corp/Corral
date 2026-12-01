import { Suspense } from "react";
import { SessionProvider } from "@/components/session/SessionProvider";
import { AppChrome } from "@/components/session/AppChrome";
import { AppSkeleton } from "@/components/app/States";

/**
 * The shell mounts once. Each /app page only owns its URL and document title.
 * Putting the shell in the page made loading.tsx swap the sidebar for a skeleton
 * on every sidenav click.
 */
export default function AppLayout({ children }: LayoutProps<"/app">) {
  return (
    <SessionProvider>
      <Suspense fallback={<div className="c-app"><AppSkeleton /></div>}>
        <AppChrome />
      </Suspense>
      {children}
    </SessionProvider>
  );
}
