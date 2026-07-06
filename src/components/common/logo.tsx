"use client";

import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

interface LogoProps {
  /** Show the wordmark next to the mark. */
  withText?: boolean;
  className?: string;
  /** Size of the mark in pixels. */
  size?: number;
  /** Use the brand accent color for the mark. */
  accent?: boolean;
}

/**
 * PRD AI brand logo: a rounded square mark with a document/spark glyph,
 * plus the wordmark "PRD AI".
 */
export function Logo({
  withText = true,
  className,
  size = 32,
  accent = true,
}: LogoProps) {
  const t = useTranslations("common");
  return (
    <span
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label={t("appName")}
    >
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center rounded-xl shadow-sm",
          accent
            ? "bg-brand text-brand-foreground"
            : "bg-primary text-primary-foreground",
        )}
        style={{ width: size, height: size }}
      >
        <svg
          width={size * 0.6}
          height={size * 0.6}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M9 13h6" />
          <path d="M9 17h4" />
        </svg>
      </span>
      {withText && (
        <span className="text-lg font-semibold tracking-tight">
          PRD <span className="text-brand">AI</span>
        </span>
      )}
    </span>
  );
}
