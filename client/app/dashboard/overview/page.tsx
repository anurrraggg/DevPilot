"use client";

import { AppShell } from "@/components/ui/layouts/app-shell";
import { RequireAuth } from "@/components/providers/require-auth";
import { OverviewDashboard } from "@/components/dashboard/overview-dashboard";
import { useCurrentUser } from "@/hooks/use-auth";
import { useRepos } from "@/hooks/use-repo";

export default function DashboardOverviewPage() {
  return (
    <RequireAuth>
      <OverviewContent />
    </RequireAuth>
  );
}

function OverviewContent() {
  const { data: user } = useCurrentUser();
  const { data: repos = [] } = useRepos();

  if (!user) return null;

  return (
    <AppShell>
      <div className="mx-auto flex w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <section>
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            Welcome, {user.displayName}
          </h1>
          <p className="mt-2 text-muted-foreground">
            Choose a repository or connect a new GitHub workspace.
          </p>
        </section>
        <div className="mt-8">
          <OverviewDashboard repos={repos} />
        </div>
      </div>
    </AppShell>
  );
}
