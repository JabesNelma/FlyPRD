"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Bell,
  Bot,
  CreditCard,
  Info,
  Languages,
  Monitor,
  Moon,
  Palette,
  Sun,
  TriangleAlert,
  User as UserIcon,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { useAppStore } from "@/hooks/use-app-store";
import { updateProfile, deleteAccount } from "@/lib/placeholder";
import { APP_VERSION, APP_BUILD, LOCALES } from "@/constants";
import type { Locale, Plan } from "@/types";

import { PageHeader } from "@/components/common/page-header";
import { Logo } from "@/components/common/logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

/* ---------------------------------- types --------------------------------- */

interface TabDef {
  value: string;
  labelKey: string;
  icon: LucideIcon;
}

interface ProfileFormValues {
  name: string;
  email: string;
}

interface NotificationPrefs {
  email: boolean;
  push: boolean;
  productUpdates: boolean;
  weeklyDigest: boolean;
  securityAlerts: boolean;
}

interface NotifItem {
  key: keyof NotificationPrefs;
  titleKey: string;
  descKey: string;
}

/* --------------------------------- consts --------------------------------- */

const TABS: TabDef[] = [
  { value: "profile", labelKey: "settings.tabs.profile", icon: UserIcon },
  { value: "appearance", labelKey: "settings.tabs.appearance", icon: Palette },
  { value: "language", labelKey: "settings.tabs.language", icon: Languages },
  { value: "aiModel", labelKey: "settings.tabs.aiModel", icon: Bot },
  { value: "notifications", labelKey: "settings.tabs.notifications", icon: Bell },
  { value: "billing", labelKey: "settings.tabs.billing", icon: CreditCard },
  { value: "dangerZone", labelKey: "settings.tabs.dangerZone", icon: TriangleAlert },
  { value: "about", labelKey: "settings.tabs.about", icon: Info },
];

const PLAN_KEY: Record<Plan, string> = {
  free: "settings.billing.planFree",
  pro: "settings.billing.planPro",
  team: "settings.billing.planTeam",
};

const NOTIF_ITEMS: NotifItem[] = [
  { key: "email", titleKey: "settings.notifications.email", descKey: "settings.notifications.emailDescription" },
  { key: "push", titleKey: "settings.notifications.push", descKey: "settings.notifications.pushDescription" },
  { key: "productUpdates", titleKey: "settings.notifications.productUpdates", descKey: "settings.notifications.productUpdatesDescription" },
  { key: "weeklyDigest", titleKey: "settings.notifications.weeklyDigest", descKey: "settings.notifications.weeklyDigestDescription" },
  { key: "securityAlerts", titleKey: "settings.notifications.securityAlerts", descKey: "settings.notifications.securityAlertsDescription" },
];

const ACCENT_SWATCHES = [
  { name: "emerald", className: "bg-brand" },
  { name: "violet", className: "bg-violet-500" },
  { name: "amber", className: "bg-amber-500" },
  { name: "rose", className: "bg-rose-500" },
  { name: "sky", className: "bg-sky-500" },
] as const;

/* --------------------------------- helpers -------------------------------- */

function initials(name: string): string {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/* ------------------------------- Profile tab ------------------------------ */

function ProfileSection() {
  const t = useTranslations();
  const user = useAppStore((s) => s.user);
  const setUser = useAppStore((s) => s.setUser);
  const [saving, setSaving] = React.useState(false);

  const { register, handleSubmit } = useForm<ProfileFormValues>({
    defaultValues: {
      name: user?.name ?? "",
      email: user?.email ?? "",
    },
  });

  const onSubmit = async (values: ProfileFormValues) => {
    setSaving(true);
    try {
      await updateProfile({ name: values.name, email: values.email });
      if (user) {
        setUser({ ...user, name: values.name, email: values.email });
      }
      toast.success(t("settings.profile.saved"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("settings.profile.title")}</CardTitle>
        <CardDescription>{t("settings.profile.description")}</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-6">
          {/* Avatar row */}
          <div className="flex flex-wrap items-center gap-4">
            <Avatar className="size-14">
              <AvatarFallback className="bg-brand/10 text-brand text-base font-semibold">
                {initials(user?.name ?? "")}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => toast.info(t("common.comingSoon"))}
              >
                {t("settings.profile.changeAvatar")}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-muted-foreground"
                onClick={() => toast.info(t("common.comingSoon"))}
              >
                {t("settings.profile.removeAvatar")}
              </Button>
            </div>
          </div>

          <Separator />

          {/* Form fields */}
          <div className="grid gap-2">
            <Label htmlFor="profile-name">{t("settings.profile.name")}</Label>
            <Input
              id="profile-name"
              autoComplete="name"
              placeholder={t("settings.profile.namePlaceholder")}
              {...register("name")}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="profile-email">{t("settings.profile.email")}</Label>
            <Input
              id="profile-email"
              type="email"
              autoComplete="email"
              placeholder={t("settings.profile.emailPlaceholder")}
              {...register("email")}
            />
          </div>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button
            type="submit"
            disabled={saving}
            className="bg-brand text-brand-foreground hover:bg-brand/90"
          >
            {saving ? t("common.saving") : t("settings.profile.save")}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

/* ----------------------------- Appearance tab ----------------------------- */

function AppearanceSection() {
  const t = useTranslations();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const [accent, setAccent] = React.useState<string>("emerald");
  const [density, setDensity] = React.useState<string>("comfortable");

  const themeOptions = [
    { value: "light", label: t("settings.appearance.themeLight"), icon: Sun },
    { value: "dark", label: t("settings.appearance.themeDark"), icon: Moon },
    { value: "system", label: t("settings.appearance.themeSystem"), icon: Monitor },
  ] as const;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("settings.appearance.title")}</CardTitle>
        <CardDescription>{t("settings.appearance.description")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Theme segmented control */}
        <div className="space-y-3">
          <div>
            <Label>{t("settings.appearance.theme")}</Label>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("settings.appearance.themeDescription")}
            </p>
          </div>
          <div
            role="radiogroup"
            aria-label={t("settings.appearance.theme")}
            className="inline-flex items-center gap-1 rounded-lg bg-muted p-1"
          >
            {themeOptions.map((opt) => {
              const Icon = opt.icon;
              const active = mounted && theme === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setTheme(opt.value)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="size-4" />
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <Separator />

        {/* Accent swatches */}
        <div className="space-y-3">
          <div>
            <Label>{t("settings.appearance.accent")}</Label>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("settings.appearance.accentDescription")}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {ACCENT_SWATCHES.map((a) => {
              const active = accent === a.name;
              return (
                <button
                  key={a.name}
                  type="button"
                  aria-label={a.name}
                  aria-pressed={active}
                  onClick={() => {
                    if (a.name === "emerald") {
                      setAccent(a.name);
                    } else {
                      toast.info(t("common.comingSoon"));
                    }
                  }}
                  className={cn(
                    "size-7 rounded-full ring-2 ring-offset-2 ring-offset-background transition-all outline-none focus-visible:ring-ring",
                    a.className,
                    active
                      ? "ring-foreground/40"
                      : "ring-transparent hover:ring-foreground/20",
                  )}
                />
              );
            })}
          </div>
        </div>

        <Separator />

        {/* Density */}
        <div className="space-y-3">
          <div>
            <Label>{t("settings.appearance.density")}</Label>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("settings.appearance.densityDescription")}
            </p>
          </div>
          <RadioGroup
            value={density}
            onValueChange={setDensity}
            className="grid gap-3 sm:grid-cols-2"
          >
            <Label
              htmlFor="density-comfortable"
              className="flex items-start gap-3 rounded-lg border p-3 cursor-pointer transition-colors has-[[data-state=checked]]:border-brand has-[[data-state=checked]]:bg-brand/5"
            >
              <RadioGroupItem value="comfortable" id="density-comfortable" className="mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-sm font-medium">
                  {t("settings.appearance.densityComfortable")}
                </p>
              </div>
            </Label>
            <Label
              htmlFor="density-compact"
              className="flex items-start gap-3 rounded-lg border p-3 cursor-pointer transition-colors has-[[data-state=checked]]:border-brand has-[[data-state=checked]]:bg-brand/5"
            >
              <RadioGroupItem value="compact" id="density-compact" className="mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-sm font-medium">
                  {t("settings.appearance.densityCompact")}
                </p>
              </div>
            </Label>
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------ Language tab ------------------------------ */

function LanguageSection() {
  const t = useTranslations();
  const locale = useAppStore((s) => s.locale);
  const setLocale = useAppStore((s) => s.setLocale);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("settings.language.title")}</CardTitle>
        <CardDescription>{t("settings.language.description")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <RadioGroup
          value={locale}
          onValueChange={(v) => setLocale(v as Locale)}
          className="grid gap-3"
          aria-label={t("settings.language.select")}
        >
          {LOCALES.map((opt) => {
            const active = locale === opt.code;
            return (
              <Label
                key={opt.code}
                htmlFor={`locale-${opt.code}`}
                className={cn(
                  "flex items-center gap-3 rounded-lg border p-3 cursor-pointer transition-colors",
                  active && "border-brand bg-brand/5",
                )}
              >
                <RadioGroupItem value={opt.code} id={`locale-${opt.code}`} />
                <span className="text-xl leading-none" aria-hidden="true">
                  {opt.flag}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">
                    {t(`language.name.${opt.code}`)}
                  </p>
                  <p className="text-xs uppercase text-muted-foreground">
                    {opt.code}
                  </p>
                </div>
              </Label>
            );
          })}
        </RadioGroup>
        <p className="text-xs text-muted-foreground">
          {t("settings.language.note")}
        </p>
      </CardContent>
    </Card>
  );
}

/* ----------------------------- AI Model tab ------------------------------- */

function AiModelSection() {
  const t = useTranslations();
  return (
    <Card className="bg-muted/40">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <CardTitle>{t("settings.aiModel.title")}</CardTitle>
          <Badge variant="secondary">{t("settings.aiModel.comingSoon")}</Badge>
        </div>
        <CardDescription>{t("settings.aiModel.description")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-2">
          <Label>{t("settings.aiModel.model")}</Label>
          <Select disabled>
            <SelectTrigger className="w-full">
              <SelectValue placeholder={t("settings.aiModel.selectModel")} />
            </SelectTrigger>
            <SelectContent />
          </Select>
        </div>
        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <Label>{t("settings.aiModel.temperature")}</Label>
            <span className="font-mono text-xs text-muted-foreground">0.7</span>
          </div>
          <Slider defaultValue={[70]} disabled aria-label={t("settings.aiModel.temperature")} />
        </div>
        <p className="text-xs text-muted-foreground">
          {t("settings.aiModel.note")}
        </p>
      </CardContent>
    </Card>
  );
}

/* ---------------------------- Notifications tab --------------------------- */

function NotificationsSection() {
  const t = useTranslations();
  const [prefs, setPrefs] = React.useState<NotificationPrefs>({
    email: true,
    push: false,
    productUpdates: true,
    weeklyDigest: true,
    securityAlerts: true,
  });
  const [saving, setSaving] = React.useState(false);

  const handleSave = async () => {
    setSaving(true);
    // Simulate a save round-trip; no backend placeholder exists yet for this.
    await new Promise((r) => setTimeout(r, 250));
    setSaving(false);
    toast.success(t("settings.saved"));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("settings.notifications.title")}</CardTitle>
        <CardDescription>{t("settings.notifications.description")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-1">
        {NOTIF_ITEMS.map((item, idx) => (
          <div
            key={item.key}
            className={cn(
              "flex items-center justify-between gap-4 py-3",
              idx < NOTIF_ITEMS.length - 1 && "border-b",
            )}
          >
            <div className="min-w-0">
              <p className="text-sm font-medium">{t(item.titleKey)}</p>
              <p className="text-xs text-muted-foreground">{t(item.descKey)}</p>
            </div>
            <Switch
              checked={prefs[item.key]}
              onCheckedChange={(checked) =>
                setPrefs((prev) => ({ ...prev, [item.key]: checked }))
              }
              aria-label={t(item.titleKey)}
            />
          </div>
        ))}
      </CardContent>
      <CardFooter className="justify-end">
        <Button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="bg-brand text-brand-foreground hover:bg-brand/90"
        >
          {saving ? t("common.saving") : t("settings.notifications.save")}
        </Button>
      </CardFooter>
    </Card>
  );
}

/* ------------------------------- Billing tab ------------------------------ */

function BillingSection() {
  const t = useTranslations();
  const user = useAppStore((s) => s.user);
  const plan = user?.plan ?? "free";

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("settings.billing.title")}</CardTitle>
        <CardDescription>{t("settings.billing.description")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div>
            <p className="text-xs text-muted-foreground">
              {t("settings.billing.currentPlan")}
            </p>
            <p className="mt-1 text-lg font-semibold">{t(PLAN_KEY[plan])}</p>
          </div>
          <Badge variant="secondary">{t("settings.billing.comingSoon")}</Badge>
        </div>
        <p className="text-sm text-muted-foreground">{t("settings.billing.note")}</p>
        <div className="flex flex-wrap gap-2">
          <Button disabled className="bg-brand text-brand-foreground hover:bg-brand/90">
            {t("settings.billing.upgrade")}
          </Button>
          <Button variant="outline" disabled>
            {t("settings.billing.manage")}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

/* ---------------------------- Danger Zone tab ----------------------------- */

function DangerZoneSection() {
  const t = useTranslations();
  const setUser = useAppStore((s) => s.setUser);
  const [open, setOpen] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);

  const handleConfirm = async () => {
    setDeleting(true);
    try {
      await deleteAccount();
      setUser(null);
      useAppStore.getState().goHome();
    } finally {
      setDeleting(false);
      setOpen(false);
    }
  };

  return (
    <Card className="border-destructive/30">
      <CardHeader>
        <CardTitle className="text-destructive">
          {t("settings.dangerZone.title")}
        </CardTitle>
        <CardDescription>{t("settings.dangerZone.description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-md">
            <p className="text-sm font-medium">
              {t("settings.dangerZone.deleteAccount")}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("settings.dangerZone.deleteAccountDesc")}
            </p>
          </div>
          <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>
              <Button
                type="button"
                variant="destructive"
                className="shrink-0"
              >
                {t("settings.dangerZone.deleteAccount")}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  {t("settings.dangerZone.confirmTitle")}
                </AlertDialogTitle>
                <AlertDialogDescription>
                  {t("settings.dangerZone.confirmDescription")}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={deleting}>
                  {t("settings.dangerZone.cancel")}
                </AlertDialogCancel>
                <Button
                  type="button"
                  variant="destructive"
                  onClick={handleConfirm}
                  disabled={deleting}
                >
                  {deleting ? t("common.saving") : t("settings.dangerZone.confirm")}
                </Button>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------- About tab -------------------------------- */

function AboutSection() {
  const t = useTranslations();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("settings.about.title")}</CardTitle>
        <CardDescription>{t("settings.about.description")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Logo size={40} />
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          <dt className="text-muted-foreground">{t("settings.about.version")}</dt>
          <dd className="font-mono">{APP_VERSION}</dd>
          <dt className="text-muted-foreground">{t("settings.about.build")}</dt>
          <dd className="font-mono">{APP_BUILD}</dd>
          <dt className="text-muted-foreground">{t("settings.about.license")}</dt>
          <dd className="font-mono">MIT</dd>
        </dl>
        <Separator />
        <nav
          className="flex flex-wrap gap-x-4 gap-y-1 text-sm"
          aria-label={t("settings.about.title")}
        >
          <a
            href="#"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            {t("settings.about.terms")}
          </a>
          <a
            href="#"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            {t("settings.about.privacy")}
          </a>
          <a
            href="#"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            {t("settings.about.docs")}
          </a>
        </nav>
        <p className="text-xs text-muted-foreground">
          {t("settings.about.madeWith")}
        </p>
      </CardContent>
    </Card>
  );
}

/* -------------------------------- sections map ---------------------------- */

function renderSection(value: string): React.ReactNode {
  switch (value) {
    case "profile":
      return <ProfileSection />;
    case "appearance":
      return <AppearanceSection />;
    case "language":
      return <LanguageSection />;
    case "aiModel":
      return <AiModelSection />;
    case "notifications":
      return <NotificationsSection />;
    case "billing":
      return <BillingSection />;
    case "dangerZone":
      return <DangerZoneSection />;
    case "about":
      return <AboutSection />;
    default:
      return null;
  }
}

/* --------------------------------- page ----------------------------------- */

export function SettingsPage() {
  const t = useTranslations();

  return (
    <div className="h-full overflow-y-auto scrollbar-thin">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          title={t("settings.title")}
          description={t("settings.subtitle")}
        />

        <Tabs defaultValue="profile" className="mt-6">
          <div className="flex flex-col gap-6 md:flex-row md:gap-8">
            {/* Tab list — horizontal scrollable on mobile, vertical on desktop */}
            <TabsList
              aria-label={t("settings.title")}
              className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-lg bg-transparent p-0 md:w-56 md:flex-col md:overflow-x-visible"
            >
              {TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className={cn(
                      "h-auto flex-none justify-start gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors",
                      "hover:bg-accent/60 hover:text-foreground",
                      "data-[state=active]:bg-accent data-[state=active]:text-foreground data-[state=active]:shadow-none",
                      "md:w-full",
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span className="whitespace-nowrap">{t(tab.labelKey)}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {/* Active section */}
            <div className="min-w-0 flex-1">
              {TABS.map((tab) => (
                <TabsContent key={tab.value} value={tab.value} className="mt-0">
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                  >
                    {renderSection(tab.value)}
                  </motion.div>
                </TabsContent>
              ))}
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
