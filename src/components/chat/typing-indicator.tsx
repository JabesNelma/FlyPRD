"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

/**
 * Three bouncing dots shown while the AI is "typing" the next message.
 * Wrapped in <AnimatePresence> by the parent for enter/exit transitions.
 */
export function TypingIndicator({ className }: { className?: string }) {
  const t = useTranslations("chat.typing");
  return (
    <div
      className={cn("flex items-center gap-2", className)}
      role="status"
      aria-live="polite"
      aria-label={t("label")}
    >
      <span
        className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"
        aria-hidden="true"
      >
        <span className="size-2 rounded-full bg-brand" />
      </span>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border bg-card px-3.5 py-3 shadow-xs">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="size-2 rounded-full bg-muted-foreground/60"
            animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.15,
            }}
          />
        ))}
        <span className="sr-only">{t("label")}</span>
      </div>
    </div>
  );
}
