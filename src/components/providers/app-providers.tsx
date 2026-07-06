"use client";

import { ThemeProvider } from "next-themes";
import { NextIntlClientProvider } from "next-intl";
import { useEffect } from "react";
import { useAppStore } from "@/hooks/use-app-store";
import type { Locale } from "@/types";

import idMessages from "@/messages/id.json";
import enMessages from "@/messages/en.json";
import ptMessages from "@/messages/pt.json";
import tetMessages from "@/messages/tet.json";

const messagesMap: Record<Locale, Record<string, unknown>> = {
  id: idMessages,
  en: enMessages,
  pt: ptMessages,
  tet: tetMessages,
};

export function AppProviders({ children }: { children: React.ReactNode }) {
  const locale = useAppStore((s) => s.locale);

  // Keep the <html lang> attribute in sync with the chosen locale.
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <NextIntlClientProvider
        locale={locale}
        messages={messagesMap[locale]}
        timeZone="Asia/Dili"
      >
        {children}
      </NextIntlClientProvider>
    </ThemeProvider>
  );
}
