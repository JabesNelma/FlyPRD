"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";
import { format, formatDistanceToNow, type Locale as DateFnsLocale } from "date-fns";
import { id as idLocale, enUS, ptBR } from "date-fns/locale";
import {
  SquarePen,
  FileText,
  CalendarDays,
  FileEdit,
  Type,
  History as HistoryIcon,
  LayoutTemplate,
  Settings as SettingsIcon,
  ArrowRight,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { useAppStore } from "@/hooks/use-app-store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/common/empty-state";
import type { Locale, PRDStatus, Project } from "@/types";

/* --------------------------------- helpers -------------------------------- */

/** date-fns locale per app locale. Tetun falls back to Indonesian formatting. */
const DATE_LOCALES: Record<Locale, DateFnsLocale> = {
  id: idLocale,
  en: enUS,
  pt: ptBR,
  tet: idLocale,
};

/** BCP-47 tag for number formatting per app locale. */
const NUMBER_LOCALES: Record<Locale, string> = {
  id: "id-ID",
  en: "en-US",
  pt: "pt-BR",
  tet: "id-ID",
};

/** Map a project status → badge color classes. */
function getStatusBadgeClass(status: PRDStatus): string {
  switch (status) {
    case "ready":
      return "bg-brand/10 text-brand border-brand/20";
    case "draft":
      return "bg-muted text-muted-foreground border-transparent";
    case "generating":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
    default:
      return "bg-muted text-muted-foreground border-transparent";
  }
}

/* ---------------------------------- motion -------------------------------- */

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: "easeOut" },
  },
};

/* ------------------------------ main component ---------------------------- */

export function DashboardPage() {
  const t = useTranslations("dashboard");
  const tCommon = useTranslations("common");
  const tLanding = useTranslations("landing");

  const user = useAppStore((s) => s.user);
  const projects = useAppStore((s) => s.projects);
  const startNewPRD = useAppStore((s) => s.startNewPRD);
  const openProject = useAppStore((s) => s.openProject);
  const setView = useAppStore((s) => s.setView);
  const locale = useAppStore((s) => s.locale);

  const dateLocale = DATE_LOCALES[locale];
  const numberLocale = NUMBER_LOCALES[locale];

  /* time-based greeting */
  const hour = new Date().getHours();
  const greetingKey =
    hour < 12 ? "greetingMorning" : hour < 18 ? "greetingAfternoon" : "greetingEvening";

  /* stats computation */
  const now = new Date();
  const totalPrd = projects.length;
  const thisMonth = projects.filter((p) => {
    const d = new Date(p.createdAt);
    return (
      d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    );
  }).length;
  const drafts = projects.filter((p) => p.status === "draft").length;
  const totalWords = projects.reduce((sum, p) => sum + (p.wordCount ?? 0), 0);

  /* recent projects (top 4 by updatedAt) */
  const recentProjects = React.useMemo(
    () => [...projects].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 4),
    [projects],
  );

  const showGettingStarted = projects.length <= 2;

  const userName = user?.name?.trim() || tCommon("appName");

  /* stats row */
  const stats: Array<{
    icon: LucideIcon;
    value: number;
    labelKey: "totalPrd" | "thisMonth" | "drafts" | "words";
  }> = [
    { icon: FileText, value: totalPrd, labelKey: "totalPrd" },
    { icon: CalendarDays, value: thisMonth, labelKey: "thisMonth" },
    { icon: FileEdit, value: drafts, labelKey: "drafts" },
    { icon: Type, value: totalWords, labelKey: "words" },
  ];

  /* quick actions */
  const quickActions: Array<{
    icon: LucideIcon;
    titleKey: "newPrd" | "browseHistory" | "openTemplates" | "openSettings";
    descKey:
      | "newPrdDesc"
      | "browseHistoryDesc"
      | "openTemplatesDesc"
      | "openSettingsDesc";
    onClick: () => void;
  }> = [
    {
      icon: SquarePen,
      titleKey: "newPrd",
      descKey: "newPrdDesc",
      onClick: () => startNewPRD(),
    },
    {
      icon: HistoryIcon,
      titleKey: "browseHistory",
      descKey: "browseHistoryDesc",
      onClick: () => setView("history"),
    },
    {
      icon: LayoutTemplate,
      titleKey: "openTemplates",
      descKey: "openTemplatesDesc",
      onClick: () => toast.info(tCommon("comingSoon")),
    },
    {
      icon: SettingsIcon,
      titleKey: "openSettings",
      descKey: "openSettingsDesc",
      onClick: () => setView("settings"),
    },
  ];

  /* getting started steps (only renders when few projects) */
  const gettingStartedSteps = [
    { key: "start", n: 1 },
    { key: "answer", n: 2 },
    { key: "generate", n: 3 },
  ] as const;

  return (
    <div className="h-full overflow-y-auto scrollbar-thin">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* ------------------------------- greeting ------------------------------- */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-brand">{t(greetingKey)}</p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t("welcomeBack", { name: userName })}
            </h1>
            <p className="text-sm text-muted-foreground sm:text-base">
              {t("subtitle")}
            </p>
          </div>
          <Button
            type="button"
            onClick={() => startNewPRD()}
            size="lg"
            className="bg-brand text-brand-foreground hover:bg-brand/90"
          >
            <SquarePen className="size-4" aria-hidden="true" />
            {t("quickActions.newPrd")}
          </Button>
        </header>

        {/* --------------------------------- stats -------------------------------- */}
        <section aria-label={t("stats.totalPrd")} className="mt-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            {stats.map((stat) => (
              <motion.div key={stat.labelKey} variants={itemVariants}>
                <Card className="h-full gap-0 py-5">
                  <CardContent className="flex flex-col gap-2">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-brand/10 text-brand">
                      <stat.icon className="size-5" aria-hidden="true" />
                    </div>
                    <div className="mt-1 text-2xl font-semibold tabular-nums tracking-tight">
                      {stat.value.toLocaleString(numberLocale)}
                    </div>
                    <div className="text-xs text-muted-foreground sm:text-sm">
                      {t(`stats.${stat.labelKey}`)}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ------------------------------ quick actions ---------------------------- */}
        <section aria-labelledby="quick-actions-heading" className="mt-10">
          <h2
            id="quick-actions-heading"
            className="text-base font-semibold tracking-tight sm:text-lg"
          >
            {t("quickActions.title")}
          </h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            {quickActions.map((action) => (
              <motion.button
                key={action.titleKey}
                type="button"
                variants={itemVariants}
                whileHover={{ y: -2 }}
                onClick={action.onClick}
                aria-label={t(`quickActions.${action.titleKey}`)}
                className="group flex h-full flex-col items-start gap-3 rounded-xl border bg-card p-5 text-left shadow-sm transition-colors hover:border-brand/40 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-lg bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground"
                >
                  <action.icon className="size-5" />
                </span>
                <span className="space-y-1">
                  <span className="block text-sm font-medium">
                    {t(`quickActions.${action.titleKey}`)}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {t(`quickActions.${action.descKey}`)}
                  </span>
                </span>
              </motion.button>
            ))}
          </motion.div>
        </section>

        {/* ------------------------------ recent projects -------------------------- */}
        <section aria-labelledby="recent-projects-heading" className="mt-10">
          <div className="flex items-center justify-between">
            <h2
              id="recent-projects-heading"
              className="text-base font-semibold tracking-tight sm:text-lg"
            >
              {t("recentProjects.title")}
            </h2>
            {recentProjects.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setView("history")}
                className="text-muted-foreground hover:text-foreground"
              >
                {t("recentProjects.viewAll")}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            )}
          </div>

          {recentProjects.length === 0 ? (
            <EmptyState
              className="mt-4"
              icon={<FileText className="size-6" />}
              title={t("recentProjects.empty")}
              description={t("recentProjects.emptyDesc")}
              action={
                <Button
                  type="button"
                  onClick={() => startNewPRD()}
                  className="bg-brand text-brand-foreground hover:bg-brand/90"
                >
                  <SquarePen className="size-4" aria-hidden="true" />
                  {t("recentProjects.cta")}
                </Button>
              }
            />
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {recentProjects.map((project) => (
                <motion.div key={project.id} variants={itemVariants}>
                  <RecentProjectCard
                    project={project}
                    dateLocale={dateLocale}
                    numberLocale={numberLocale}
                    onOpen={() => openProject(project.id)}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </section>

        {/* ------------------------------ getting started -------------------------- */}
        {showGettingStarted && (
          <section aria-labelledby="getting-started-heading" className="mt-10">
            <div className="rounded-xl border bg-card p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-lg bg-brand/10 text-brand"
                >
                  <Sparkles className="size-5" />
                </span>
                <div>
                  <h2
                    id="getting-started-heading"
                    className="text-base font-semibold tracking-tight sm:text-lg"
                  >
                    {t("gettingStarted.title")}
                  </h2>
                  <p className="text-xs text-muted-foreground sm:text-sm">
                    {t("gettingStarted.subtitle")}
                  </p>
                </div>
              </div>
              <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {gettingStartedSteps.map((step) => (
                  <li
                    key={step.key}
                    className="flex items-start gap-3 rounded-lg border bg-background/50 p-4"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-semibold text-brand"
                    >
                      {step.n}
                    </span>
                    <div className="space-y-1">
                      <div className="text-sm font-medium">
                        {tLanding(`howItWorks.steps.${step.key}.title`)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {tLanding(`howItWorks.steps.${step.key}.description`)}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ sub-components ----------------------------- */

interface RecentProjectCardProps {
  project: Project;
  dateLocale: DateFnsLocale;
  numberLocale: string;
  onOpen: () => void;
}

function RecentProjectCard({
  project,
  dateLocale,
  numberLocale,
  onOpen,
}: RecentProjectCardProps) {
  const t = useTranslations("dashboard");
  const tPrd = useTranslations("prd");
  const tCommon = useTranslations("common");

  const title = project.title?.trim() || tPrd("defaultTitle");
  const updatedDate = new Date(project.updatedAt);
  const isReady = project.status === "ready";
  const actionLabel = isReady ? t("card.open") : t("card.continue");

  return (
    <Card className="h-full gap-0 py-5">
      <CardContent className="flex h-full flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3
            className="line-clamp-2 text-sm font-medium leading-snug"
            title={title}
          >
            {title}
          </h3>
          <Badge
            variant="outline"
            className={cn("shrink-0", getStatusBadgeClass(project.status))}
          >
            {t(`card.${project.status}`)}
          </Badge>
        </div>

        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
          <time
            dateTime={updatedDate.toISOString()}
            title={format(updatedDate, "PPP", { locale: dateLocale })}
          >
            {t("card.updated")}{" "}
            {formatDistanceToNow(updatedDate, {
              addSuffix: true,
              locale: dateLocale,
            })}
          </time>
          <span>
            {project.wordCount.toLocaleString(numberLocale)}{" "}
            {tCommon("wordsShort")}
          </span>
        </div>

        <div className="mt-auto pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onOpen}
            className="w-full justify-center"
          >
            {actionLabel}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
