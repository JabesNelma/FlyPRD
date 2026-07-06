"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Check, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const STEP_KEYS = [
  "analyzing",
  "structuring",
  "writing",
  "reviewing",
] as const;

/**
 * Centered animated overlay shown while the PRD is being generated. The four
 * steps light up in sequence (cycled every ~850ms) and a brand Loader2
 * spinner spins next to the title.
 */
export function GeneratingOverlay({ className }: { className?: string }) {
  const t = useTranslations("chat.generating");
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setActive((prev) => Math.min(prev + 1, STEP_KEYS.length - 1));
    }, 850);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-6 px-6 py-10 text-center",
        className,
      )}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="flex size-14 items-center justify-center rounded-2xl bg-brand/10 text-brand"
      >
        <Sparkles className="size-6" aria-hidden="true" />
      </motion.div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-center gap-2">
          <Loader2
            className="size-4 animate-spin text-brand"
            aria-hidden="true"
          />
          <h3 className="text-base font-semibold tracking-tight">
            {t("title")}
          </h3>
        </div>
        <p className="mx-auto max-w-sm text-sm text-muted-foreground">
          {t("description")}
        </p>
      </div>

      <ul className="w-full max-w-sm space-y-2.5 text-left">
        {STEP_KEYS.map((key, idx) => {
          const isComplete = idx < active;
          const isActive = idx === active;
          return (
            <li key={key} className="flex items-center gap-3">
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isComplete && "border-brand bg-brand text-brand-foreground",
                  isActive && "border-brand bg-brand/10 text-brand",
                  !isComplete && !isActive && "border-border bg-muted text-muted-foreground",
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isComplete ? (
                    <motion.span
                      key="check"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                    >
                      <Check className="size-3.5" aria-hidden="true" />
                    </motion.span>
                  ) : isActive ? (
                    <motion.span
                      key="spinner"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                    >
                      <Loader2
                        className="size-3.5 animate-spin"
                        aria-hidden="true"
                      />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="dot"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="size-1.5 rounded-full bg-current"
                    />
                  )}
                </AnimatePresence>
              </span>
              <span
                className={cn(
                  "text-sm transition-colors",
                  isActive && "font-medium text-foreground",
                  isComplete && "text-muted-foreground line-through decoration-muted",
                  !isComplete && !isActive && "text-muted-foreground/70",
                )}
              >
                {t(`steps.${key}`)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
