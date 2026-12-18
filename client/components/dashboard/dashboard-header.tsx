"use client";

import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

type DashboardHeaderProps = {
  title: string;
  description?: string;
  onRefresh?: () => void;
  refreshing?: boolean;
};

export function DashboardHeader({
  title,
  description,
  onRefresh,
  refreshing,
}: DashboardHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-heading text-2xl font-bold">{title}</h1>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {onRefresh && (
        <Button
          variant="outline"
          onClick={onRefresh}
          disabled={refreshing}
          className="gap-2"
        >
          <RefreshCw
            aria-hidden="true"
            className={refreshing ? "size-4 animate-spin" : "size-4"}
          />
          Refresh
        </Button>
      )}
    </div>
  );
}
