"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api } from "@/lib/api";
import { queryKeys } from "@/lib/query-key";
import { toast } from "@/components/ui/toast";

import type { Repository } from "@/lib/api";

const INDEXING_POLL_MS = 2000;

export function getRepoProgress(
  repo: Pick<Repository, "fileTotal" | "filesProcessed">,
) {
  if (repo.fileTotal === 0) return 0;
  return Math.min(
    100,
    Math.round((repo.filesProcessed / repo.fileTotal) * 100),
  );
}

function hasIndexingRepos(repos: Repository[] | undefined) {
  return repos?.some(
    (repo) => repo.indexStatus === "INDEXING" || repo.indexStatus === "PENDING",
  ) ?? false;
}

function updateRepoInListCache(
  queryClient: ReturnType<typeof useQueryClient>,
  repo: Repository,
) {
  queryClient.setQueryData<Repository[]>(queryKeys.repos.list(), (current) => {
    if (!current) return current;
    return current.map((item) => (item.id === repo.id ? repo : item));
  });
}

export function useRepos() {
  return useQuery({
    queryKey: queryKeys.repos.list(),
    queryFn: async () => {
      const repos = await api.listRepos(false);
      if (repos.length === 0) {
        return api.listRepos(true);
      }
      return repos;
    },
    staleTime: 30_000,
    refetchInterval: (query) =>
      hasIndexingRepos(query.state.data) ? INDEXING_POLL_MS : false,
  });
}

export function useRepo(id: string) {
  return useQuery({
    queryKey: queryKeys.repos.detail(id),
    queryFn: () => api.getRepo(id),
    enabled: Boolean(id),
  });
}

export function useIndexStatus(id: string) {
  return useQuery({
    queryKey: queryKeys.repos.status(id),
    queryFn: () => api.indexStatus(id),
    enabled: Boolean(id),
    refetchInterval: (query) =>
      query.state.data?.indexStatus === "INDEXING" ? 1500 : false,
  });
}

export function useStartIndex(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => api.startIndex(id),
    onSuccess: (repo) => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.repos.detail(id),
      });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.repos.status(id),
      });
      if (repo) {
        updateRepoInListCache(queryClient, repo);
      }
      void queryClient.invalidateQueries({ queryKey: queryKeys.repos.list() });
      toast.add({
        title: "Indexing started",
        description: "Repository indexing is in progress.",
        type: "loading",
      });
    },
    onError: (error) => {
      toast.add({
        title: "Could not start indexing",
        description: error instanceof Error ? error.message : "Indexing failed",
        type: "error",
      });
    },
  });
}

export function useRefreshRepos() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => api.listRepos(true),
    onMutate: () => {
      toast.add({
        title: "Syncing repositories",
        description: "Fetching the latest repositories from GitHub.",
        type: "loading",
      });
    },
    onSuccess: (repos) => {
      queryClient.setQueryData(queryKeys.repos.list(), repos);
      toast.add({
        title: "Sync successful",
        description: `${repos.length} repositories loaded`,
        type: "success",
      });
    },
    onError: (error) => {
      toast.add({
        title: "Sync failed",
        description: error instanceof Error ? error.message : "Could not sync",
        type: "error",
      });
    },
  });
}