"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { Spinner } from "@/components/ui/spinner";
import { useCurrentUser } from "@/hooks/use-auth";

export function RequireAuth({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { data: user, isPending, isError, isFetched } = useCurrentUser();

  useEffect(() => {
    if (isPending || !isFetched) return;
    if (isError || !user) {
      router.replace("/login?next=/dashboard");
    }
  }, [isError, isFetched, isPending, router, user]);

  if (isPending || !isFetched) {
    return (
      <main className="flex min-h-svh items-center justify-center">
        <div className="flex flex-col items-center justify-center gap-3 text-muted-foreground">
          <Spinner className="size-6" />
          <p className="text-sm">Loading your workspace...</p>
        </div>
      </main>
    );
  }

  if (isError || !user) return null;

  return <>{children}</>;
}
