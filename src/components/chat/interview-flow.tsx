"use client";

import { useTranslations } from "next-intl";
import { INTERVIEW_STEPS } from "@/constants";
import type { InterviewStep } from "@/types";
import { cn } from "@/lib/utils";

interface InterviewProgressProps {
  currentStep: InterviewStep;
  className?: string;
}

/**
 * Compact horizontal interview stepper. Shows the current step label,
 * a "{current}/{total}" counter, and a segmented progress bar where each
 * segment is one of {@link INTERVIEW_STEPS}. Completed segments are filled
 * with the brand accent and the active segment pulses.
 */
export function InterviewProgress({
  currentStep,
  className,
}: InterviewProgressProps) {
  const t = useTranslations("chat.flow");
  const currentIndex = INTERVIEW_STEPS.indexOf(currentStep);
  const total = INTERVIEW_STEPS.length;
  const current = Math.max(1, currentIndex + 1);

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg border bg-card/60 px-3 py-2 text-xs",
        className,
      )}
      role="group"
      aria-label={t("title")}
    >
      <span className="shrink-0 font-medium text-muted-foreground">
        {t("step", { current, total })}
      </span>
      <span className="truncate font-medium text-foreground">
        {t(currentStep)}
      </span>

      {/* Segmented progress bar */}
      <div
        className="ml-auto flex min-w-0 flex-1 items-center gap-1"
        aria-hidden="true"
      >
        {INTERVIEW_STEPS.map((step, idx) => {
          const isComplete = idx < currentIndex;
          const isActive = idx === currentIndex;
          return (
            <span
              key={step}
              title={t(step)}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                isComplete && "bg-brand",
                isActive && "animate-pulse bg-brand",
                !isComplete && !isActive && "bg-muted",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
