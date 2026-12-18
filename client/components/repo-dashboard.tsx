"use client";

import Link from "next/link";
import { FolderGit2 } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function RepoDashboard() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col px-5 py-12 sm:px-8 sm:py-16">
      <section>
        <h1 className="font-heading text-2xl font-bold">Welcome to DevPilot</h1>
        <p className="mt-2 text-muted-foreground">
          Connect a GitHub repository to start exploring it.
        </p>
        <Link
          href="/login"
          className={cn(buttonVariants({ size: "lg" }), "mt-6 gap-2")}
        >
          <FolderGit2 aria-hidden="true" className="size-4" />
          Connect repository
        </Link>
      </section>
    </main>
  );
}
