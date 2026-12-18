"use client";

import { FolderGit2, Palette } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ModeToggle } from "@/components/ui/mode-toggle";

export function SettingsDashboard() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette aria-hidden="true" className="size-4" />
            Appearance
          </CardTitle>
          <CardDescription>Choose how DevPilot looks on this device.</CardDescription>
        </CardHeader>
        <CardContent>
          <ModeToggle />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderGit2 aria-hidden="true" className="size-4" />
            GitHub connection
          </CardTitle>
          <CardDescription>
            Manage repository access from the GitHub account connection.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
