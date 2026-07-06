"use client";

import { useAppStore } from "@/hooks/use-app-store";
import { LandingPage } from "@/components/landing/landing-page";
import { LoginPage } from "@/components/auth/login-page";
import { AppLayout } from "@/components/layout/app-layout";
import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { ChatPage } from "@/components/chat/chat-page";
import { HistoryPage } from "@/components/history/history-page";
import { SettingsPage } from "@/components/settings/settings-page";

/**
 * Single-route application root. The visible "page" is driven by the
 * `view` field in the global Zustand store (`useAppStore`).
 *
 *  - landing / login : standalone full-viewport pages (no app shell)
 *  - dashboard / chat / history / settings : rendered inside AppLayout
 */
export default function Home() {
  const view = useAppStore((s) => s.view);

  if (view === "landing") return <LandingPage />;
  if (view === "login") return <LoginPage />;

  return (
    <AppLayout>
      {view === "dashboard" && <DashboardPage />}
      {view === "chat" && <ChatPage />}
      {view === "history" && <HistoryPage />}
      {view === "settings" && <SettingsPage />}
    </AppLayout>
  );
}
