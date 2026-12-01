"use client";

import { Component, type ReactNode } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import AppError from "@/app/app/error";
import { appScreenProps } from "@/lib/appPage";
import { AppScreen } from "./AppScreen";

class ShellError extends Component<{ children: ReactNode }, { error: (Error & { digest?: string }) | null }> {
  state: { error: (Error & { digest?: string }) | null } = { error: null };
  static getDerivedStateFromError(error: Error & { digest?: string }) {
    return { error };
  }
  render() {
    const { error } = this.state;
    if (error) return <AppError error={error} retry={() => this.setState({ error: null })} />;
    return this.props.children;
  }
}

/** The signed-in shell, mounted once for every /app route. */
export function AppChrome() {
  const pathname = usePathname();
  const search = useSearchParams();
  const { key, props } = appScreenProps(pathname, search);
  return (
    <ShellError>
      <AppScreen key={key} {...props} />
    </ShellError>
  );
}
