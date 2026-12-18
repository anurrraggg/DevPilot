import Link from "next/link";
import { ArrowRight, CodeXml } from "lucide-react";

import { GithubIcon } from "@/components/icons/github-icon";
import { LanguageIcon } from "@/components/icons/language-icon";
import { AppShell } from "@/components/ui/layouts/app-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: CodeXml,
    title: "Understand your code",
    description:
      "Ask questions about your project and get answers grounded in its code.",
  },
  {
    icon: GithubIcon,
    title: "Bring a repository",
    description:
      "Connect GitHub to give your coding assistant project context.",
  },
  {
    icon: LanguageIcon,
    title: "Work across languages",
    description:
      "Explore the tools, patterns, and languages used in your codebase.",
  },
];

export default function Home() {
  return (
    <AppShell>
      <div className="mx-auto flex w-full max-w-6xl flex-col px-5 py-12 sm:px-8 sm:py-16">
        <section className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Your AI coding workspace
          </div>
          <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Get to know your codebase.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Connect a GitHub repository and explore your project with an AI
            assistant that understands the code you work with.
          </p>
          <Link
            href="/login"
            className={cn(buttonVariants({ size: "lg" }), "mt-7 gap-2")}
          >
            Connect GitHub
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </section>

        <section
          aria-label="DevPilot features"
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-xl border bg-card p-5 shadow-sm"
            >
              <div className="mb-5 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon aria-hidden="true" className="size-5" />
              </div>
              <h2 className="font-heading text-base font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </article>
          ))}
        </section>
      </div>
    </AppShell>
  );
}
