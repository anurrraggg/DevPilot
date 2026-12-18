"use client";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { ErrorAlert } from "@/components/dashboard/error-alert";
import { RepoCard } from "@/components/dashboard/repo-card";
import { Spinner } from "@/components/ui/spinner";
import { useRefreshRepos, useRepos } from "@/hooks/use-repo";

export function RepoDashboard() {
  const { data: repos, isPending, isError, error, refetch } = useRepos();
  const refreshRepos = useRefreshRepos();

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col px-5 py-12 sm:px-8 sm:py-16">
      <DashboardHeader
        title="Repositories"
        description="Manage and index your GitHub repositories."
        onRefresh={() => refreshRepos.mutate()}
        refreshing={refreshRepos.isPending}
      />

      {isPending && (
        <div className="flex min-h-64 items-center justify-center">
          <Spinner className="size-6" />
        </div>
      )}

      {isError && (
        <div className="mt-6">
          <ErrorAlert
            message={error.message}
            onRetry={() => void refetch()}
          />
        </div>
      )}

      {!isPending && !isError && repos && (
        <section className="mt-6 grid gap-4 md:grid-cols-2">
          {repos.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </section>
      )}
    </main>
  );
}
