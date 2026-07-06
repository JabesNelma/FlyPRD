"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Sparkles, FileText, CheckCircle2, ArrowRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types";

export interface ChatMessageBubbleProps {
  message: ChatMessage;
  /** Click handler for the welcome screen's suggested-prompt chips. */
  onSuggestedClick?: (text: string) => void;
  /** Click handler for the welcome "Start the interview" button. */
  onStartInterview?: () => void;
  /** Click handler for the "Skip" affordance on a question card. */
  onSkipQuestion?: () => void;
  /** Click handler for the "Generate the PRD now" button on the ready card. */
  onGenerate?: () => void;
  /** Click handler for the "View PRD" button on the finished card. */
  onViewPrd?: () => void;
  /** Click handler for the "Start a new PRD" button on the finished card. */
  onStartNew?: () => void;
}

const SUGGESTED_KEYS = [
  "idea",
  "goal",
  "users",
  "features",
  "problem",
] as const;

/**
 * A single chat message. Renders differently based on `message.kind`:
 * - `welcome`   — centered card with greeting, intro, suggested prompts and a
 *                  primary "Start the interview" button.
 * - `question`  — left-aligned assistant bubble + muted hint + Skip button.
 * - `ready`     — centered card announcing the interview is complete, with a
 *                  brand "Generate the PRD now" button.
 * - `finished`  — centered card announcing the PRD is ready, with "View PRD"
 *                  and "Start a new PRD" actions.
 * - default     — regular bubble: user (right, brand) or assistant (left, card).
 */
export function ChatMessageBubble({
  message,
  onSuggestedClick,
  onStartInterview,
  onSkipQuestion,
  onGenerate,
  onViewPrd,
  onStartNew,
}: ChatMessageBubbleProps) {
  const t = useTranslations("chat");

  // Special full-width cards.
  if (message.kind === "welcome") {
    return (
      <MessageWrapper>
        <CardShell tone="brand-soft" icon={<Sparkles className="size-5" />}>
          <h2 className="text-lg font-semibold tracking-tight">
            {t("welcome.greeting")}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t("welcome.intro")}
          </p>

          <div className="mt-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {t("suggested.title")}
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSuggestedClick?.(t(`suggested.items.${key}`))}
                  className="rounded-full border bg-background px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-brand/40 hover:bg-brand/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                >
                  {t(`suggested.items.${key}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Button
              type="button"
              onClick={onStartInterview}
              className="bg-brand text-brand-foreground hover:bg-brand/90"
            >
              {t("welcome.startButton")}
              <ArrowRight className="size-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onStartInterview}
            >
              {t("welcome.skipButton")}
            </Button>
          </div>
        </CardShell>
      </MessageWrapper>
    );
  }

  if (message.kind === "ready") {
    return (
      <MessageWrapper>
        <CardShell tone="brand-soft" icon={<FileText className="size-5" />}>
          <h2 className="text-base font-semibold tracking-tight">
            {t("ready.title")}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t("ready.description")}
          </p>
          <div className="mt-4">
            <Button
              type="button"
              onClick={onGenerate}
              className="bg-brand text-brand-foreground hover:bg-brand/90"
            >
              <Sparkles className="size-4" />
              {t("ready.button")}
            </Button>
          </div>
        </CardShell>
      </MessageWrapper>
    );
  }

  if (message.kind === "finished") {
    return (
      <MessageWrapper>
        <CardShell tone="brand-soft" icon={<CheckCircle2 className="size-5" />}>
          <h2 className="text-base font-semibold tracking-tight">
            {t("finished.title")}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t("finished.description")}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button
              type="button"
              onClick={onViewPrd}
              className="bg-brand text-brand-foreground hover:bg-brand/90"
            >
              <FileText className="size-4" />
              {t("finished.viewPrd")}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onStartNew}
            >
              <Plus className="size-4" />
              {t("finished.startNew")}
            </Button>
          </div>
        </CardShell>
      </MessageWrapper>
    );
  }

  // Regular bubble (user / assistant text / question).
  const isUser = message.role === "user";
  const isQuestion = message.kind === "question";
  const hint =
    isQuestion && message.step
      ? t(`questions.${message.step}.hint`)
      : undefined;

  return (
    <MessageWrapper align={isUser ? "right" : "left"}>
      <div
        className={cn(
          "flex w-full gap-2.5",
          isUser ? "flex-row-reverse" : "flex-row",
        )}
      >
        <Avatar isUser={isUser} />
        <div
          className={cn(
            "flex min-w-0 max-w-[85%] flex-col gap-1",
            isUser ? "items-end" : "items-start",
          )}
        >
          <span className="px-1 text-[11px] font-medium text-muted-foreground">
            {isUser ? t("message.you") : t("message.ai")}
          </span>
          <div
            className={cn(
              "whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-xs",
              isUser
                ? "rounded-tr-sm bg-brand text-brand-foreground"
                : "rounded-tl-sm border bg-card text-card-foreground",
            )}
          >
            {message.content}
          </div>
          {isQuestion && hint && (
            <div className="mt-0.5 flex w-full items-center justify-between gap-2 px-1">
              <p className="text-xs text-muted-foreground">{hint}</p>
              <button
                type="button"
                onClick={onSkipQuestion}
                className="shrink-0 rounded-md px-2 py-0.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
              >
                {t("questionCard.skip")}
              </button>
            </div>
          )}
        </div>
      </div>
    </MessageWrapper>
  );
}

/* --------------------------- helpers & sub-parts -------------------------- */

function MessageWrapper({
  children,
  align = "left",
}: {
  children: React.ReactNode;
  align?: "left" | "right" | "center";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={cn(
        "w-full",
        align === "center" && "mx-auto max-w-xl",
      )}
    >
      {children}
    </motion.div>
  );
}

function CardShell({
  children,
  icon,
  tone = "default",
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  tone?: "default" | "brand-soft";
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-5 shadow-sm",
        tone === "brand-soft"
          ? "border-brand/20 bg-brand/5"
          : "bg-card text-card-foreground",
      )}
    >
      {icon && (
        <div className="mb-3 inline-flex size-9 items-center justify-center rounded-xl bg-brand/10 text-brand">
          {icon}
        </div>
      )}
      {children}
    </div>
  );
}

function Avatar({ isUser }: { isUser: boolean }) {
  return (
    <div
      className={cn(
        "mt-5 flex size-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold shadow-sm",
        isUser
          ? "bg-brand text-brand-foreground"
          : "bg-brand/10 text-brand",
      )}
      aria-hidden="true"
    >
      {isUser ? (
        <span className="size-3 rounded-full bg-current" />
      ) : (
        <Sparkles className="size-3.5" />
      )}
    </div>
  );
}
