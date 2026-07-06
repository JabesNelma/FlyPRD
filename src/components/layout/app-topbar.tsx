"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Bell, Menu, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { LanguageSwitcher } from "@/components/common/language-switcher";
import { useAppStore } from "@/hooks/use-app-store";

function timeAgo(ts: number, locale: string): string {
  const diff = Date.now() - ts;
  const mins = Math.round(diff / 60000);
  const hours = Math.round(mins / 60);
  const days = Math.round(hours / 24);
  try {
    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
    if (mins < 60) return rtf.format(-mins, "minute");
    if (hours < 24) return rtf.format(-hours, "hour");
    return rtf.format(-days, "day");
  } catch {
    if (mins < 60) return `${mins}m`;
    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  }
}

export function AppTopbar() {
  const t = useTranslations();
  const locale = useAppStore((s) => s.locale);
  const setMobileNavOpen = useAppStore((s) => s.setMobileNavOpen);
  const notifications = useAppStore((s) => s.notifications);
  const markAllRead = useAppStore((s) => s.markAllNotificationsRead);

  const unread = notifications.filter((n) => !n.read).length;

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-background/80 px-3 backdrop-blur sm:px-5">
      {/* Mobile menu */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        aria-label={t("common.menu")}
        onClick={() => setMobileNavOpen(true)}
      >
        <Menu className="size-5" />
      </Button>

      {/* Search */}
      <div className="relative hidden max-w-md flex-1 sm:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder={t("nav.search")}
          className="h-9 pl-9"
          aria-label={t("common.search")}
        />
      </div>

      <div className="flex-1 sm:hidden" />

      {/* Right cluster */}
      <div className="flex items-center gap-1">
        <LanguageSwitcher />
        <ThemeToggle />

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              aria-label={t("nav.notifications")}
            >
              <Bell className="size-[1.15rem]" />
              {unread > 0 && (
                <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-brand text-[9px] font-bold text-brand-foreground">
                  {unread}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 p-0">
            <div className="flex items-center justify-between border-b px-3 py-2.5">
              <span className="text-sm font-semibold">
                {t("notifications.title")}
              </span>
              {unread > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="text-xs font-medium text-brand hover:underline"
                >
                  {t("notifications.markAllRead")}
                </button>
              )}
            </div>
            <div className="max-h-80 overflow-y-auto scrollbar-thin">
              {notifications.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                  {t("notifications.empty")}
                </p>
              ) : (
                notifications.map((n) => (
                  <DropdownMenuItem
                    key={n.id}
                    className="flex flex-col items-start gap-0.5 px-3 py-2.5"
                  >
                    <div className="flex w-full items-center gap-2">
                      {!n.read && (
                        <span className="size-1.5 shrink-0 rounded-full bg-brand" />
                      )}
                      <span className="flex-1 text-sm font-medium">
                        {t(n.titleKey as never)}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {timeAgo(n.createdAt, locale)}
                      </span>
                    </div>
                    <span className="pl-3.5 text-xs text-muted-foreground">
                      {t(n.descKey as never)}
                    </span>
                  </DropdownMenuItem>
                ))
              )}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Upgrade (desktop) */}
        <Button
          size="sm"
          className="ml-1 hidden gap-1.5 bg-brand text-brand-foreground hover:bg-brand/90 lg:inline-flex"
          onClick={() => useAppStore.getState().setView("settings")}
        >
          <Sparkles className="size-3.5" />
          {t("nav.upgradePlan")}
        </Button>
      </div>
    </header>
  );
}
