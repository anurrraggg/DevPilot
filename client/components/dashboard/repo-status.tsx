"use client";

import { CheckCircle2, CircleDashed, LoaderCircle, TriangleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { IndexStatus } from "@/lib/api";

type RepoStatusProps = {
  status: IndexStatus;
};

export function RepoStatus({ status }: RepoStatusProps) {
  if (status === "READY") {
    return (
      <Badge variant="secondary" className="gap-1 text-emerald-600">
        <CheckCircle2 aria-hidden="true" />
        Ready
      </Badge>
    );
  }

  if (status === "INDEXING") {
    return (
      <Badge variant="secondary" className="gap-1">
        <LoaderCircle aria-hidden="true" className="animate-spin" />
        Indexing
      </Badge>
    );
  }

  if (status === "FAILED") {
    return (
      <Badge variant="destructive" className="gap-1">
        <TriangleAlert aria-hidden="true" />
        Failed
      </Badge>
    );
  }

  return (
    <Badge variant="outline" className="gap-1">
      <CircleDashed aria-hidden="true" />
      Pending
    </Badge>
  );
}
