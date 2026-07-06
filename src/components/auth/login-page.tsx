"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  FileText,
  Loader2,
  Lock,
  MessageSquare,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { LanguageSwitcher } from "@/components/common/language-switcher";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAppStore } from "@/hooks/use-app-store";
import {
  handleFacebookLogin,
  handleGoogleLogin,
} from "@/lib/placeholder";

type Provider = "google" | "facebook";

/* --------------------------------- icons --------------------------------- */

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M21.6 12.227c0-.638-.057-1.252-.164-1.84H12v3.481h5.384a4.6 4.6 0 0 1-1.996 3.018v2.51h3.232c1.891-1.742 2.98-4.305 2.98-7.169Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 4.964-.895 6.62-2.422l-3.232-2.51c-.895.6-2.04.955-3.388.955-2.605 0-4.81-1.76-5.598-4.123H3.062v2.59A9.996 9.996 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.402 13.9A6.013 6.013 0 0 1 6.09 12c0-.66.114-1.3.314-1.9V7.51H3.062A9.996 9.996 0 0 0 2 12c0 1.614.386 3.14 1.062 4.49l3.34-2.59Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.977c1.47 0 2.788.506 3.823 1.498l2.867-2.867C16.96 2.99 14.696 2 12 2A9.996 9.996 0 0 0 3.062 7.51l3.34 2.59C7.191 7.737 9.396 5.977 12 5.977Z"
      />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#1877F2"
        d="M24 12.073C24 5.404 18.627 0 12 0S0 5.404 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.017 1.792-4.683 4.532-4.683 1.312 0 2.686.235 2.686.235v2.97h-1.514c-1.49 0-1.955.928-1.955 1.879v2.262h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z"
      />
    </svg>
  );
}

/* ------------------------------ feature list ----------------------------- */

const FEATURES = [
  { icon: MessageSquare, key: "interview" as const },
  { icon: FileText, key: "generate" as const },
  { icon: Sparkles, key: "structured" as const },
];

/* --------------------------------- page ---------------------------------- */

export function LoginPage() {
  const t = useTranslations("auth");
  const tCommon = useTranslations("common");
  const tLanding = useTranslations("landing");

  const setUser = useAppStore((s) => s.setUser);
  const enterApp = useAppStore((s) => s.enterApp);
  const goHome = useAppStore((s) => s.goHome);

  const [loadingProvider, setLoadingProvider] =
    React.useState<Provider | null>(null);
  const isLoading = loadingProvider !== null;

  async function handleProvider(provider: Provider) {
    if (isLoading) return;
    setLoadingProvider(provider);
    try {
      const user =
        provider === "google"
          ? await handleGoogleLogin()
          : await handleFacebookLogin();
      setUser(user);
      enterApp();
    } catch {
      toast.error(tCommon("error"));
    } finally {
      setLoadingProvider(null);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <main className="flex flex-1 flex-col lg:flex-row">
        {/* ----------------------------- left panel ----------------------------- */}
        <aside
          aria-hidden="true"
          className="relative hidden overflow-hidden bg-zinc-950 text-zinc-50 lg:flex lg:w-1/2 lg:flex-col lg:justify-between lg:p-12"
        >
          {/* decorative backgrounds */}
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.15]" />
          <div className="pointer-events-none absolute -left-24 -top-32 size-96 rounded-full bg-brand/30 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-zinc-950/80" />

          {/* logo */}
          <div className="relative">
            <Logo withText size={40} />
          </div>

          {/* showcase */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative space-y-8"
          >
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200 backdrop-blur">
                <Sparkles className="size-3.5 text-brand" />
                {tCommon("tagline")}
              </span>
              <p className="max-w-md text-pretty text-2xl font-semibold leading-snug tracking-tight">
                {tLanding("hero.subtitle")}
              </p>
            </div>

            <ul className="space-y-4">
              {FEATURES.map(({ icon: Icon, key }) => (
                <li key={key} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand ring-1 ring-inset ring-white/10">
                    <Icon className="size-4" />
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium text-zinc-100">
                      {tLanding(`features.items.${key}.title`)}
                    </p>
                    <p className="text-sm text-zinc-400">
                      {tLanding(`features.items.${key}.description`)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="relative text-xs text-zinc-500">
            © {new Date().getFullYear()} PRD AI
          </div>
        </aside>

        {/* ----------------------------- right panel ---------------------------- */}
        <section className="relative flex flex-1 flex-col">
          {/* top bar */}
          <div className="flex items-center justify-between gap-2 p-4 sm:p-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={goHome}
              className="gap-1.5 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              <span className="hidden sm:inline">{t("backHome")}</span>
              <span className="sr-only sm:hidden">{t("backHome")}</span>
            </Button>
            <div className="flex items-center gap-1">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>

          {/* centered auth card */}
          <div className="flex flex-1 items-center justify-center px-4 pb-12 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="w-full max-w-sm"
            >
              <Card className="border-border/70 shadow-lg sm:shadow-xl">
                <CardHeader className="items-center gap-2 text-center">
                  <div className="flex justify-center">
                    <Logo withText={false} size={44} />
                  </div>
                  <CardTitle className="text-2xl tracking-tight">
                    {t("title")}
                  </CardTitle>
                  <CardDescription className="text-pretty">
                    {t("subtitle")}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Google */}
                  <Button
                    variant="outline"
                    className="h-11 w-full gap-2.5 bg-background"
                    onClick={() => handleProvider("google")}
                    disabled={isLoading}
                  >
                    {loadingProvider === "google" ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <GoogleIcon />
                    )}
                    {loadingProvider === "google"
                      ? tCommon("loading")
                      : t("google")}
                  </Button>

                  {/* Facebook */}
                  <Button
                    variant="outline"
                    className="h-11 w-full gap-2.5 bg-background"
                    onClick={() => handleProvider("facebook")}
                    disabled={isLoading}
                  >
                    {loadingProvider === "facebook" ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <FacebookIcon />
                    )}
                    {loadingProvider === "facebook"
                      ? tCommon("loading")
                      : t("facebook")}
                  </Button>

                  {/* Separator with overlay label */}
                  <div className="relative py-1">
                    <Separator />
                    <span className="bg-card text-muted-foreground absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-2 text-xs">
                      {t("orContinueWith")}
                    </span>
                  </div>

                  {/* Guest (disabled, with tooltip) */}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span
                        tabIndex={0}
                        className={cn(
                          "block w-full cursor-not-allowed outline-none",
                          "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:rounded-md",
                        )}
                      >
                        <Button
                          variant="secondary"
                          className="h-11 w-full cursor-not-allowed gap-2.5"
                          disabled
                        >
                          <Lock className="size-4" />
                          {t("guestDisabled")}
                        </Button>
                      </span>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      {t("guestTooltip")}
                    </TooltipContent>
                  </Tooltip>

                  {/* Agreement with rich-text links */}
                  <p className="text-center text-xs leading-relaxed text-muted-foreground">
                    {t.rich("agreement", {
                      terms: (chunks) => (
                        <a
                          href="#"
                          className="text-brand font-medium underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:rounded"
                        >
                          {chunks}
                        </a>
                      ),
                      privacy: (chunks) => (
                        <a
                          href="#"
                          className="text-brand font-medium underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:rounded"
                        >
                          {chunks}
                        </a>
                      ),
                    })}
                  </p>

                  {/* Demo note */}
                  <p className="text-center text-[11px] text-muted-foreground/80">
                    {t("demoNote")}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
