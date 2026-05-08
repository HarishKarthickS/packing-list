"use client";

import { StoreProvider } from "@/data/store";
import { AppShell } from "@/ui/AppShell";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <AppShell>{children}</AppShell>
    </StoreProvider>
  );
}
