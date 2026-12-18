"use client";

import { AlertCircle, CodeXml } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { DevPilotIcon } from "@/components/icons/devpilot-icon";
import { GithubIcon } from "@/components/icons/github-icon";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { Spinner } from "@/components/ui/spinner";
import { ApiError, getGitHubLoginUrl } from "@/lib/api";
import { useCurrentUser } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

function LoginLoading() {
  return (
    <main className="flex min-h-svh items-center justify-center">
      <Spinner className="size-8" />
    </main>
  );
}

function LoginContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { data: user, error, isPending, isError, isFetched } =
    useCurrentUser();
  const requestedNext = searchParams.get("next");
  const next =
    requestedNext?.startsWith("/") &&
    !requestedNext.startsWith("//") &&
    !requestedNext.includes("\\")
      ? requestedNext
      : "/dashboard";

  useEffect(() => {
    if (!isFetched || isPending) return;
    if (user) {
      router.replace(next);
      return;
    }

  }, [isFetched, isPending, next, router, user]);

  const requestError =
    isError && !(error instanceof ApiError && error.status === 401)
      ? "We couldn't check your sign-in. Please try again."
      : null;

  if (isPending) {
    return <LoginLoading />;
  }

  const hasOAuthError = searchParams.get("error") === "oauth_failed";

  return (
    <div className="relative flex min-h-svh flex-col overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-x-0 top-0 h-96 bg-primary/10 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      </div>

      <header className="relative z-10 flex h-16 items-center justify-between px-5 sm:px-8">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <DevPilotIcon className="size-9 text-primary" />
          <span className="font-heading text-lg font-semibold tracking-tight">
            DevPilot
          </span>
        </Link>
        <ModeToggle />
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10">
        <Card className="w-full max-w-sm border-border/70 bg-card/90 shadow-lg shadow-foreground/5 backdrop-blur-xl">
          <CardHeader className="space-y-4 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-foreground text-background">
              <CodeXml aria-hidden="true" className="size-6" />
            </div>
            <div className="space-y-1">
              <CardTitle className="font-heading text-xl">Sign in</CardTitle>
              <CardDescription>
                Connect GitHub to chat with your repositories.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {(hasOAuthError || requestError) && (
              <Alert variant="destructive">
                <AlertCircle />
                <AlertTitle>Sign-in failed</AlertTitle>
                <AlertDescription>
                  {requestError ?? "Please try again."}
                </AlertDescription>
              </Alert>
            )}

            <a
              href={getGitHubLoginUrl()}
              className={cn(
                buttonVariants({ size: "lg" }),
                "inline-flex w-full items-center justify-center gap-2 bg-foreground text-background hover:bg-foreground/90",
              )}
            >
              <GithubIcon className="size-5" />
              Continue with GitHub
            </a>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginLoading />}>
      <LoginContent />
    </Suspense>
  );
}
