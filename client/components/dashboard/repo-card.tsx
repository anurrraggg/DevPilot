"use client";

import { ExternalLink, FolderGit2, Lock, Play } from "lucide-react";
import Link from "next/link";

import { LanguageBadge } from "@/components/dashboard/language-badge";
import { RepoStatus } from "@/components/dashboard/repo-status";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getRepoProgress, useStartIndex } from "@/hooks/use-repo";
import type { Repository } from "@/lib/api";

type RepoCardProps = {
  repo: Repository;
};

export function RepoCard({ repo }: RepoCardProps) {
  const startIndex = useStartIndex(repo.id);
  const progress = getRepoProgress(repo);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {repo.isPrivate ? (
            <Lock aria-hidden="true" className="size-4 text-muted-foreground" />
          ) : (
            <FolderGit2 aria-hidden="true" className="size-4 text-muted-foreground" />
          )}
          <span className="truncate">{repo.fullName}</span>
        </CardTitle>
        <CardDescription className="line-clamp-2 min-h-10">
          {repo.description || "No repository description"}
        </CardDescription>
        <CardAction>
          <RepoStatus status={repo.indexStatus} />
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <LanguageBadge language={repo.language} />
          {repo.defaultBranch && (
            <span className="text-xs text-muted-foreground">
              {repo.defaultBranch}
            </span>
          )}
        </div>

        {repo.indexStatus === "INDEXING" && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Indexing</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {repo.errorMessage && (
          <p className="text-xs text-destructive">{repo.errorMessage}</p>
        )}

        <div className="flex items-center justify-between gap-2">
          {repo.htmlUrl && (
            <Button
              variant="ghost"
              size="sm"
              render={<Link href={repo.htmlUrl} target="_blank" rel="noreferrer" />}
              className="gap-1.5"
            >
              <ExternalLink aria-hidden="true" className="size-3.5" />
              GitHub
            </Button>
          )}
          <Button
            size="sm"
            variant={repo.indexStatus === "READY" ? "outline" : "default"}
            onClick={() => startIndex.mutate()}
            disabled={
              startIndex.isPending ||
              repo.indexStatus === "INDEXING"
            }
            className="ml-auto gap-1.5"
          >
            <Play aria-hidden="true" className="size-3.5" />
            {repo.indexStatus === "READY" ? "Re-index" : "Index"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
