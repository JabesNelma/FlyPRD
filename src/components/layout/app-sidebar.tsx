"use client";

import { useTranslations } from "next-intl";
import {
  History,
  LayoutDashboard,
  LogOut,
  Settings,
  Sparkles,
  SquarePen,
  LayoutTemplate,
  User as UserIcon,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Logo } from "@/components/common/logo";
import { useAppStore } from "@/hooks/use-app-store";
import { logout } from "@/lib/placeholder";
import { cn } from "@/lib/utils";
import type { AppView } from "@/types";
import { toast } from "sonner";

interface NavItem {
  view: AppView;
  labelKey: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { view: "dashboard", labelKey: "nav.dashboard", icon: LayoutDashboard },
  { view: "chat", labelKey: "nav.newPrd", icon: SquarePen },
  { view: "history", labelKey: "nav.history", icon: History },
  { view: "settings", labelKey: "nav.settings", icon: Settings },
];

function initials(name: string): string {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function AppSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations();
  const view = useAppStore((s) => s.view);
  const user = useAppStore((s) => s.user);
  const startNewPRD = useAppStore((s) => s.startNewPRD);
  const setView = useAppStore((s) => s.setView);
  const setUser = useAppStore((s) => s.setUser);
  const goHome = useAppStore((s) => s.goHome);

  const name = user?.name ?? "Demo User";
  const email = user?.email ?? "demo@prdai.app";
  const plan = user?.plan ?? "free";

  const handleNav = (target: AppView) => {
    setView(target);
    onNavigate?.();
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    goHome();
    onNavigate?.();
  };

  return (
    <div className="flex h-full flex-col gap-2 bg-sidebar text-sidebar-foreground">
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center px-5">
        <button
          type="button"
          onClick={() => {
            goHome();
            onNavigate?.();
          }}
          className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={t("nav.backToHome")}
        >
          <Logo />
        </button>
      </div>

      {/* New PRD */}
      <div className="px-3">
        <Button
          onClick={() => {
            startNewPRD();
            onNavigate?.();
          }}
          className="w-full justify-start gap-2 bg-brand text-brand-foreground hover:bg-brand/90"
        >
          <SquarePen className="size-4" />
          {t("nav.newPrd")}
        </Button>
      </div>

      {/* Nav */}
      <nav
        className="mt-2 flex-1 space-y-1 px-3"
        aria-label={t("nav.mainNav")}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = view === item.view;
          return (
            <button
              key={item.view}
              type="button"
              onClick={() => handleNav(item.view)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors outline-none",
                "focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
              )}
            >
              <Icon
                className={cn("size-[1.15rem]", active && "text-brand")}
              />
              <span className="flex-1 text-left">{t(item.labelKey)}</span>
            </button>
          );
        })}

        {/* Templates — coming soon */}
        <button
          type="button"
          onClick={() => toast.info(t("common.comingSoon"))}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors outline-none",
            "focus-visible:ring-2 focus-visible:ring-ring hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
          )}
        >
          <LayoutTemplate className="size-[1.15rem]" />
          <span className="flex-1 text-left">{t("nav.templates")}</span>
          <Badge variant="secondary" className="text-[10px] font-medium">
            {t("common.comingSoon")}
          </Badge>
        </button>
      </nav>

      {/* Upgrade card */}
      <div className="px-3">
        <div className="rounded-xl border border-sidebar-border bg-card p-3.5">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-brand" />
            <p className="text-sm font-semibold">{t("nav.upgradePlan")}</p>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {t("settings.billing.note")}
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3 w-full"
            onClick={() => {
              setView("settings");
              onNavigate?.();
            }}
          >
            {t("settings.billing.upgrade")}
          </Button>
        </div>
      </div>

      {/* User */}
      <div className="border-t border-sidebar-border p-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left outline-none transition-colors hover:bg-sidebar-accent/60 focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={t("nav.userMenu")}
            >
              <Avatar className="size-9">
                <AvatarFallback className="bg-brand/10 text-brand text-xs font-semibold">
                  {initials(name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {email}
                </p>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" side="top" className="w-60">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span className="truncate">{name}</span>
              <Badge variant="outline" className="capitalize">
                {plan}
              </Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => handleNav("settings")}>
              <UserIcon className="size-4" />
              {t("nav.profile")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleNav("settings")}>
              <Settings className="size-4" />
              {t("nav.settings")}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-destructive focus:text-destructive"
            >
              <LogOut className="size-4" />
              {t("nav.logout")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
