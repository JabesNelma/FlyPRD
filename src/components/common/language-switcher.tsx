"use client";

import { useTranslations } from "next-intl";
import { Check, Globe, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAppStore } from "@/hooks/use-app-store";
import { LOCALES } from "@/constants";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  className,
  variant = "icon",
}: {
  className?: string;
  variant?: "icon" | "full";
}) {
  const t = useTranslations("language");
  const locale = useAppStore((s) => s.locale);
  const setLocale = useAppStore((s) => s.setLocale);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {variant === "icon" ? (
          <Button
            variant="ghost"
            size="icon"
            className={cn(className)}
            aria-label={t("label")}
            title={t("label")}
          >
            <Languages className="size-[1.15rem]" />
            <span className="sr-only">{t("label")}</span>
          </Button>
        ) : (
          <Button
            variant="outline"
            className={cn("gap-2", className)}
            aria-label={t("label")}
          >
            <Globe className="size-4" />
            <span className="uppercase text-xs font-semibold">{locale}</span>
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[12rem]">
        <DropdownMenuLabel>{t("select")}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {LOCALES.map((opt) => {
          const active = locale === opt.code;
          return (
            <DropdownMenuItem
              key={opt.code}
              onClick={() => setLocale(opt.code)}
              className="gap-2"
            >
              <span className="text-base leading-none">{opt.flag}</span>
              <span className="flex-1">{t(`name.${opt.code}`)}</span>
              {active && <Check className="size-4 text-brand" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
