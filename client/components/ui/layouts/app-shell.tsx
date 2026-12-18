"use client";

import { CodeXml } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { DevPilotIcon } from "@/components/icons/devpilot-icon";
import { GithubIcon } from "@/components/icons/github-icon";
import { LanguageIcon } from "@/components/icons/language-icon";
import { ModeToggle } from "@/components/ui/mode-toggle";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { dashboardNavGroups } from "@/lib/dashboard-nav";

type AppShellProps = {
  children: ReactNode;
  hideHeader?: boolean;
};

export function BrandMark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 font-semibold tracking-tight",
        className,
      )}
    >
      <DevPilotIcon className="size-8 shrink-0 text-primary" />
      <span className="font-heading text-[1.05rem] leading-none group-data-[collapsible=icon]:hidden">
        DevPilot
      </span>
    </div>
  );
}

export function AppShell({ children, hideHeader = false }: AppShellProps) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader className="px-3 py-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 px-1 text-sidebar-foreground"
          >
            <BrandMark />
          </Link>
        </SidebarHeader>

        <SidebarSeparator />

        <SidebarContent>
          {dashboardNavGroups.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = item.exact
                      ? pathname === item.href
                      : pathname.startsWith(item.href);

                    return (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          isActive={isActive}
                          tooltip={item.title}
                          render={<Link href={item.href} />}
                        >
                          <Icon aria-hidden="true" />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}

          <SidebarGroup>
            <SidebarGroupLabel>Get started</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    tooltip="Connect GitHub"
                    render={<Link href="/login" />}
                  >
                    <GithubIcon />
                    <span>Connect GitHub</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="p-3">
          <div
            className={cn(
              "rounded-lg border border-sidebar-border bg-sidebar-accent/50 p-3",
              "group-data-[collapsible=icon]:hidden",
            )}
          >
            <div className="flex items-center gap-2 text-sm font-medium">
              <CodeXml aria-hidden="true" className="size-4 text-primary" />
              Codebase assistant
            </div>
            <p className="mt-1 text-xs leading-relaxed text-sidebar-foreground/70">
              Explore your repositories with AI.
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-xs text-sidebar-foreground/60">
              <LanguageIcon className="size-3.5" />
              Multi-language projects
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset className="min-w-0">
        {!hideHeader && (
          <header className="flex h-14 shrink-0 items-center gap-3 border-b px-4">
            <SidebarTrigger className="-ml-1" />
            <div className="h-4 w-px bg-border" aria-hidden="true" />
            <span className="text-sm font-medium">Workspace</span>
            <div className="ml-auto">
              <ModeToggle />
            </div>
          </header>
        )}
        <div className="flex-1">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}