"use client";

import { FolderGit2, Languages, Library } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Repository } from "@/lib/api";

type OverviewDashboardProps = {
  repos: Repository[];
};

export function OverviewDashboard({ repos }: OverviewDashboardProps) {
  const indexed = repos.filter((repo) => repo.indexStatus === "READY").length;
  const languages = new Set(
    repos.map((repo) => repo.language).filter((language): language is string =>
      Boolean(language),
    ),
  ).size;

  const stats = [
    { label: "Repositories", value: repos.length, icon: FolderGit2 },
    { label: "Indexed", value: indexed, icon: Library },
    { label: "Languages", value: languages, icon: Languages },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map(({ label, value, icon: Icon }) => (
        <Card key={label} size="sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Icon aria-hidden="true" className="size-4 text-primary" />
              {label}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-heading text-3xl font-semibold">{value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
