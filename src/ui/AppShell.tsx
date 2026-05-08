"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/data/store";
import { ErrorBanner, LoadingScreen } from "./Status";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { ready, error, clearError, reloadFromSeed } = useStore();

  if (!ready) return <LoadingScreen />;

  return (
    <>
      <header className="topbar">
        <Link href="/" className="brand">
          Kitbag
          <span>packing lists</span>
        </Link>
        <nav className="nav-links">
          <Link href="/" className={pathname === "/" ? "active" : ""}>
            Trips
          </Link>
          <Link href="/templates" className={pathname.startsWith("/templates") ? "active" : ""}>
            Templates
          </Link>
          <Link href="/search" className={pathname.startsWith("/search") ? "active" : ""}>
            Search
          </Link>
          <Link href="/settings" className={pathname.startsWith("/settings") ? "active" : ""}>
            Settings
          </Link>
          <Link href="/trips/new" className="btn compact">
            New trip
          </Link>
        </nav>
      </header>
      {error ? (
        <ErrorBanner message={error} onDismiss={clearError} onReset={reloadFromSeed} />
      ) : null}
      <main className="stage">{children}</main>
    </>
  );
}
