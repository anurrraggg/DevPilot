"use client";

import { Badge } from "@/components/ui/badge";

type LanguageBadgeProps = {
  language?: string | null;
};

export function LanguageBadge({ language }: LanguageBadgeProps) {
  if (!language) return null;

  return (
    <Badge variant="secondary" className="font-normal">
      {language}
    </Badge>
  );
}
