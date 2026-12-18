"use client";

import { AppShell } from "@/components/ui/layouts/app-shell";
import { RequireAuth } from "@/components/providers/require-auth";
import { RepoDashboard } from "@/components/repo-dashboard";

export default function DashboardPage() {
  return (
    <RequireAuth>
      <AppShell hideHeader>
        <RepoDashboard />
      </AppShell>
    </RequireAuth>
  );
}