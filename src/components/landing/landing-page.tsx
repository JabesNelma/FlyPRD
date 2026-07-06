"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  Check,
  FileText,
  Languages,
  ListChecks,
  Menu,
  MessagesSquare,
  Quote,
  Share2,
  Sparkles,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { LanguageSwitcher } from "@/components/common/language-switcher";
import { useAppStore } from "@/hooks/use-app-store";

/* ------------------------------- animations ------------------------------- */
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

/* -------------------------------- constants -------------------------------- */
const NAV_LINKS = [
  { href: "#features", key: "features" },
  { href: "#how", key: "howItWorks" },
  { href: "#benefits", key: "benefits" },
  { href: "#pricing", key: "pricing" },
  { href: "#faq", key: "faq" },
] as const;

const LOGOS = ["Acme", "Globex", "Initech", "Umbrella", "Stark"] as const;

const FEATURE_ITEMS = [
  { key: "interview", icon: MessagesSquare },
  { key: "generate", icon: FileText },
  { key: "structured", icon: ListChecks },
  { key: "fast", icon: Zap },
  { key: "export", icon: Share2 },
  { key: "multilingual", icon: Languages },
] as const;

const HOW_STEPS = ["start", "answer", "generate", "review"] as const;

const BENEFIT_ITEMS = [
  "saveTime",
  "quality",
  "alignment",
  "clarity",
  "decisions",
  "onboard",
] as const;

const FAQ_ITEMS = ["q1", "q2", "q3", "q4", "q5", "q6"] as const;

const PRICING_TIERS = [
  { key: "free", highlighted: false },
  { key: "pro", highlighted: true },
  { key: "team", highlighted: false },
] as const;

/* --------------------------------- Navbar --------------------------------- */
function Navbar() {
  const t = useTranslations("landing");
  const tNav = useTranslations("nav");
  const setView = useAppStore((s) => s.setView);
  const [open, setOpen] = React.useState(false);

  const goLogin = () => setView("login");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        aria-label={tNav("mainNav")}
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Logo />
        </button>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {t(`nav.${link.key}`)}
            </a>
          ))}
        </div>

        {/* Right actions (desktop) */}
        <div className="hidden items-center gap-1 md:flex">
          <ThemeToggle />
          <LanguageSwitcher />
          <Button variant="ghost" size="sm" onClick={goLogin}>
            {t("nav.signIn")}
          </Button>
          <Button
            size="sm"
            className="bg-brand text-brand-foreground hover:bg-brand/90"
            onClick={goLogin}
          >
            {t("nav.getStarted")}
          </Button>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("mobileMenu.open")}
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetTitle className="sr-only">{tNav("mainNav")}</SheetTitle>
              <div className="px-6 pt-6">
                <Logo />
              </div>
              <div className="mt-2 flex flex-col gap-1 px-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    {t(`nav.${link.key}`)}
                  </a>
                ))}
              </div>
              <div className="mt-auto flex flex-col gap-2 border-t p-4">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setOpen(false);
                    goLogin();
                  }}
                >
                  {t("nav.signIn")}
                </Button>
                <Button
                  className="bg-brand text-brand-foreground hover:bg-brand/90"
                  onClick={() => {
                    setOpen(false);
                    goLogin();
                  }}
                >
                  {t("nav.getStarted")}
                </Button>
                <div className="pt-2">
                  <LanguageSwitcher variant="full" className="w-full" />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

/* ------------------------------ Section header ----------------------------- */
function SectionHeader({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="mx-auto max-w-2xl text-center"
    >
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">
        {label}
      </p>
      <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-pretty text-base text-muted-foreground">
        {subtitle}
      </p>
    </motion.div>
  );
}

/* ------------------------------ Hero mockup -------------------------------- */
function HeroMockup() {
  return (
    <Card className="overflow-hidden p-0 shadow-2xl shadow-foreground/5">
      <div className="grid gap-0 md:grid-cols-2">
        {/* Chat side */}
        <div className="border-b p-5 md:border-b-0 md:border-r">
          <div className="mb-4 flex items-center gap-2">
            <span className="size-2 rounded-full bg-brand" />
            <span className="text-xs font-medium text-muted-foreground">
              PRD AI
            </span>
          </div>
          <div className="space-y-3">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-3.5 py-2.5 text-sm text-muted-foreground">
              What product idea do you want to build?
            </div>
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-brand px-3.5 py-2.5 text-sm text-brand-foreground">
              A task management app for remote teams.
            </div>
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-3.5 py-2.5 text-sm text-muted-foreground">
              Great! What&apos;s the main business goal?
            </div>
            <div className="flex w-fit gap-1 rounded-2xl rounded-tl-sm bg-muted px-3.5 py-3">
              <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground/60" />
              <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground/60 [animation-delay:150ms]" />
              <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground/60 [animation-delay:300ms]" />
            </div>
          </div>
        </div>

        {/* PRD side */}
        <div className="bg-muted/30 p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="size-4 text-brand" />
              <span className="text-xs font-medium">PRD.md</span>
            </div>
            <Badge className="border-0 bg-brand/15 text-brand">Ready</Badge>
          </div>
          <div className="space-y-2">
            <div className="h-3 w-2/3 rounded bg-foreground/80" />
            <div className="h-2 w-full rounded bg-muted-foreground/30" />
            <div className="h-2 w-5/6 rounded bg-muted-foreground/30" />
            <div className="h-2 w-4/6 rounded bg-muted-foreground/30" />
            <div className="mt-3 h-2.5 w-1/3 rounded bg-foreground/60" />
            <div className="h-2 w-full rounded bg-muted-foreground/30" />
            <div className="h-2 w-3/4 rounded bg-muted-foreground/30" />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="h-8 rounded bg-muted-foreground/15" />
              <div className="h-8 rounded bg-muted-foreground/15" />
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ---------------------------------- Hero ---------------------------------- */
function Hero() {
  const t = useTranslations("landing");
  const setView = useAppStore((s) => s.setView);

  const stats = [
    { value: t("hero.stat1Value"), label: t("hero.stat1Label") },
    { value: t("hero.stat2Value"), label: t("hero.stat2Label") },
    { value: t("hero.stat3Value"), label: t("hero.stat3Label") },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background grid with radial fade */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]"
        aria-hidden="true"
      />
      {/* Subtle brand glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex justify-center"
          >
            <Badge
              variant="outline"
              className="gap-1.5 rounded-full bg-background/60 px-3 py-1 text-xs font-medium backdrop-blur"
            >
              <Sparkles className="size-3.5 text-brand" />
              {t("hero.badge")}
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
          >
            {t("hero.title")}{" "}
            <span className="text-brand">{t("hero.titleHighlight")}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto mt-6 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button
              size="lg"
              className="w-full bg-brand text-brand-foreground hover:bg-brand/90 sm:w-auto"
              onClick={() => setView("login")}
            >
              {t("hero.ctaPrimary")}
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
              asChild
            >
              <a href="#how">{t("hero.ctaSecondary")}</a>
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-4 text-sm text-muted-foreground"
          >
            {t("hero.note")}
          </motion.p>
        </div>

        {/* Hero mockup */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-16 max-w-5xl"
        >
          <HeroMockup />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------- Logos ---------------------------------- */
function Logos() {
  const t = useTranslations("landing");
  return (
    <section className="border-y bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-wider text-muted-foreground/70">
          {t("logos.label")}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {LOGOS.map((name) => (
            <span
              key={name}
              className="text-lg font-semibold text-muted-foreground/60"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Features -------------------------------- */
function Features() {
  const t = useTranslations("landing");
  return (
    <section id="features" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeader
          label={t("features.sectionLabel")}
          title={t("features.sectionTitle")}
          subtitle={t("features.sectionSubtitle")}
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURE_ITEMS.map(({ key, icon: Icon }) => (
            <motion.div key={key} variants={fadeUp}>
              <Card className="h-full p-6 transition-shadow hover:shadow-md">
                <div className="flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold">
                  {t(`features.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t(`features.items.${key}.description`)}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------ How it works ------------------------------ */
function HowItWorks() {
  const t = useTranslations("landing");
  return (
    <section id="how" className="scroll-mt-24 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeader
          label={t("howItWorks.sectionLabel")}
          title={t("howItWorks.sectionTitle")}
          subtitle={t("howItWorks.sectionSubtitle")}
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative mt-16 grid gap-10 md:grid-cols-4"
        >
          {/* Connecting line on desktop */}
          <div
            className="absolute left-0 right-0 top-6 hidden h-px bg-border md:block"
            aria-hidden="true"
          />
          {HOW_STEPS.map((stepKey, idx) => (
            <motion.div key={stepKey} variants={fadeUp} className="relative">
              <div className="flex size-12 items-center justify-center rounded-full border-2 border-brand/30 bg-card text-sm font-semibold text-brand">
                {idx + 1}
              </div>
              <p className="mt-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {t(`howItWorks.steps.${stepKey}.step`)}
              </p>
              <h3 className="mt-1 text-base font-semibold">
                {t(`howItWorks.steps.${stepKey}.title`)}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {t(`howItWorks.steps.${stepKey}.description`)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------- Benefits -------------------------------- */
function Benefits() {
  const t = useTranslations("landing");
  return (
    <section id="benefits" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeader
          label={t("benefits.sectionLabel")}
          title={t("benefits.sectionTitle")}
          subtitle={t("benefits.sectionSubtitle")}
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {BENEFIT_ITEMS.map((key) => (
            <motion.div key={key} variants={fadeUp}>
              <div className="flex items-start gap-3 rounded-xl border bg-card p-5">
                <div className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <Check className="size-4" />
                </div>
                <div>
                  <h3 className="text-base font-semibold">
                    {t(`benefits.items.${key}.title`)}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t(`benefits.items.${key}.description`)}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------ Testimonials ------------------------------ */
function Testimonials() {
  const t = useTranslations("landing");
  return (
    <section id="testimonials" className="scroll-mt-24 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeader
          label={t("testimonials.sectionLabel")}
          title={t("testimonials.sectionTitle")}
          subtitle={t("testimonials.sectionSubtitle")}
        />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto mt-12 flex max-w-md flex-col items-center gap-4 rounded-2xl border border-dashed bg-card/50 p-10 text-center"
        >
          <div className="flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand">
            <Quote className="size-6" />
          </div>
          <p className="text-sm text-muted-foreground">
            {t("testimonials.comingSoon")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------- Pricing -------------------------------- */
function Pricing() {
  const t = useTranslations("landing");
  const setView = useAppStore((s) => s.setView);
  const [billing, setBilling] = React.useState<"monthly" | "yearly">(
    "monthly",
  );

  return (
    <section id="pricing" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeader
          label={t("pricing.sectionLabel")}
          title={t("pricing.sectionTitle")}
          subtitle={t("pricing.sectionSubtitle")}
        />

        {/* Billing toggle */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-full border bg-muted/40 p-1">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                billing === "monthly"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t("pricing.monthly")}
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              className={cn(
                "flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                billing === "yearly"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t("pricing.yearly")}
              <Badge className="border-0 bg-brand/15 text-brand">
                {t("pricing.saveBadge")}
              </Badge>
            </button>
          </div>
        </div>

        {/* Tiers */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-6 lg:grid-cols-3"
        >
          {PRICING_TIERS.map(({ key, highlighted }) => (
            <motion.div key={key} variants={fadeUp}>
              <Card
                className={cn(
                  "relative h-full p-6",
                  highlighted && "border-brand ring-1 ring-brand shadow-lg",
                )}
              >
                {highlighted && (
                  <Badge className="absolute -top-3 left-6 border-0 bg-brand text-brand-foreground">
                    {t("pricing.tiers.pro.name")}
                  </Badge>
                )}
                <h3 className="text-lg font-semibold">
                  {t(`pricing.tiers.${key}.name`)}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t(`pricing.tiers.${key}.description`)}
                </p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight">
                    {t(`pricing.tiers.${key}.price`)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {t(`pricing.tiers.${key}.period`)}
                  </span>
                </div>
                <Button
                  className={cn(
                    "mt-6 w-full",
                    highlighted &&
                      "bg-brand text-brand-foreground hover:bg-brand/90",
                  )}
                  variant={highlighted ? "default" : "outline"}
                  onClick={() => setView("login")}
                >
                  {t(`pricing.tiers.${key}.cta`)}
                </Button>
                <div className="mt-2 flex justify-center">
                  <span className="text-xs text-muted-foreground">
                    {t("pricing.comingSoonBadge")}
                  </span>
                </div>
                <ul className="mt-6 space-y-3">
                  {[1, 2, 3, 4].map((i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                      <span className="text-muted-foreground">
                        {t(`pricing.tiers.${key}.features.f${i}`)}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ----------------------------------- FAQ ---------------------------------- */
function FAQ() {
  const t = useTranslations("landing");
  return (
    <section id="faq" className="scroll-mt-24 bg-muted/20">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeader
          label={t("faq.sectionLabel")}
          title={t("faq.sectionTitle")}
          subtitle={t("faq.sectionSubtitle")}
        />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-10 rounded-2xl border bg-card p-6"
        >
          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((q, idx) => (
              <AccordionItem key={q} value={`item-${idx + 1}`}>
                <AccordionTrigger className="text-left text-base font-medium">
                  {t(`faq.items.${q}.question`)}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {t(`faq.items.${q}.answer`)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------- CTA band -------------------------------- */
function CTABand() {
  const t = useTranslations("landing");
  const setView = useAppStore((s) => s.setView);
  return (
    <section className="relative overflow-hidden bg-brand text-brand-foreground">
      <div
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            {t("cta.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base text-brand-foreground/80">
            {t("cta.subtitle")}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              className="w-full bg-background text-foreground hover:bg-background/90 sm:w-auto"
              onClick={() => setView("login")}
            >
              {t("cta.button")}
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full border-brand-foreground/30 bg-transparent text-brand-foreground hover:bg-brand-foreground/10 sm:w-auto"
              asChild
            >
              <a href="#features">{t("cta.secondary")}</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------- Footer --------------------------------- */
type FooterLink = {
  label: string;
  href?: string;
  onClick?: () => void;
};

function Footer() {
  const t = useTranslations("landing");
  const setView = useAppStore((s) => s.setView);
  const year = new Date().getFullYear();

  const columns: Array<{ title: string; items: FooterLink[] }> = [
    {
      title: t("footer.product"),
      items: [
        { label: t("footer.productItems.features"), href: "#features" },
        { label: t("footer.productItems.pricing"), href: "#pricing" },
        { label: t("footer.productItems.newPrd"), onClick: () => setView("login") },
      ],
    },
    {
      title: t("footer.resources"),
      items: [
        { label: t("footer.resourcesItems.docs"), href: "#" },
        { label: t("footer.resourcesItems.blog"), href: "#" },
        { label: t("footer.resourcesItems.templates"), href: "#" },
      ],
    },
    {
      title: t("footer.company"),
      items: [
        { label: t("footer.companyItems.about"), href: "#" },
        { label: t("footer.companyItems.careers"), href: "#" },
        { label: t("footer.companyItems.contact"), href: "#" },
      ],
    },
    {
      title: t("footer.legal"),
      items: [
        { label: t("footer.legalItems.privacy"), href: "#" },
        { label: t("footer.legalItems.terms"), href: "#" },
      ],
    },
  ];

  return (
    <footer className="mt-auto border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Brand column */}
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              {t("footer.description")}
            </p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-foreground">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((item, idx) => (
                  <li key={`${col.title}-${idx}`}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={item.onClick}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            {t("footer.copyright", { year })}
          </p>
          <p className="text-xs text-muted-foreground">
            {t("footer.madeWith")}
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------- LandingPage ------------------------------ */
export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main>
        <Hero />
        <Logos />
        <Features />
        <HowItWorks />
        <Benefits />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTABand />
      </main>
      <Footer />
    </div>
  );
}
