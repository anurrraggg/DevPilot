"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { Spinner } from "@/components/ui/spinner";
import { useCurrentUser } from "@/hooks/use-auth";

export default function AuthCallbackPage() {
  const router = useRouter();
  const { data: user, isPending, isError, isFetched } = useCurrentUser();

  useEffect(() => {
    if (!isFetched || isPending) return;

    if (user) {
      router.replace("/dashboard");
    } else if (isError) {
      router.replace("/login?error=session");
    }
  }, [isError, isFetched, isPending, router, user]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <Spinner className="size-6" />
      <p className="text-sm text-muted-foreground">Finishing GitHub sign-in…</p>
    </main>
  );
}
