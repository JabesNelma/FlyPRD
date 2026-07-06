"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  FileText,
  Pencil,
  SquarePen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { EmptyState } from "@/components/common/empty-state";
import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessageBubble } from "@/components/chat/chat-message";
import { TypingIndicator } from "@/components/chat/typing-indicator";
import { InterviewProgress } from "@/components/chat/interview-flow";
import {
  useAppStore,
  useCurrentProject,
} from "@/hooks/use-app-store";
import { INTERVIEW_STEPS, SAMPLE_PRD_MARKDOWN } from "@/constants";
import { generatePRD } from "@/lib/placeholder";
import { cn } from "@/lib/utils";
import type { InterviewStep } from "@/types";

const QUESTION_STEPS: InterviewStep[] = [
  "idea",
  "goal",
  "users",
  "features",
  "problems",
  "additional",
];

function nextStepAfter(step: InterviewStep): InterviewStep {
  const idx = INTERVIEW_STEPS.indexOf(step);
  const next = INTERVIEW_STEPS[Math.min(idx + 1, INTERVIEW_STEPS.length - 1)];
  return next as InterviewStep;
}

interface ChatConversationProps {
  /** Controlled state for showing the PRD panel on mobile. */
  showPrdMobile: boolean;
  onTogglePrdMobile: (next: boolean) => void;
}

/**
 * Left conversation panel — header (back, editable title, new chat, view PRD,
 * copy/export), the interview progress bar, the scrolling message list, and
 * the message input. Drives the entire simulated AI interview flow.
 */
export function ChatConversation({
  showPrdMobile,
  onTogglePrdMobile,
}: ChatConversationProps) {
  const t = useTranslations("chat");
  const tCommon = useTranslations("common");
  const tNav = useTranslations("nav");
  const tPrd = useTranslations("prd");

  const project = useCurrentProject();
  const addMessage = useAppStore((s) => s.addMessage);
  const setProjectStep = useAppStore((s) => s.setProjectStep);
  const advanceStep = useAppStore((s) => s.advanceStep);
  const setPRD = useAppStore((s) => s.setPRD);
  const setProjectStatus = useAppStore((s) => s.setProjectStatus);
  const startNewPRD = useAppStore((s) => s.startNewPRD);
  const renameProject = useAppStore((s) => s.renameProject);
  const setView = useAppStore((s) => s.setView);

  const [isTyping, setIsTyping] = React.useState(false);
  const [prefill, setPrefill] = React.useState<string | undefined>(undefined);
  const [focusTick, setFocusTick] = React.useState(0);

  // Inline title editing.
  const [isEditingTitle, setIsEditingTitle] = React.useState(false);
  const [titleDraft, setTitleDraft] = React.useState("");

  const messagesEndRef = React.useRef<HTMLDivElement | null>(null);
  const titleInputRef = React.useRef<HTMLInputElement | null>(null);

  const messages = project?.messages ?? [];
  const currentStep = project?.currentStep ?? "welcome";
  const isGenerating =
    project?.status === "generating" || currentStep === "generating";
  const isInputDisabled =
    !project ||
    isTyping ||
    isGenerating ||
    currentStep === "welcome" ||
    currentStep === "ready" ||
    currentStep === "finished";

  // ----- welcome auto-seed -----
  React.useEffect(() => {
    if (!project) return;
    if (project.messages.length === 0 && project.currentStep === "welcome") {
      addMessage(project.id, {
        role: "assistant",
        content: "",
        kind: "welcome",
        step: "welcome",
      });
    }
  }, [project?.id, addMessage]);

  // ----- auto-scroll on new message / typing change -----
  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, isTyping, isGenerating]);

  // ----- focus title input when editing starts -----
  React.useEffect(() => {
    if (isEditingTitle) {
      requestAnimationFrame(() => titleInputRef.current?.focus());
    }
  }, [isEditingTitle]);

  // ----- input placeholder -----
  const inputPlaceholder =
    QUESTION_STEPS.includes(currentStep) && project
      ? t(`questions.${currentStep}.placeholder`)
      : t("input.placeholder");

  // ----- helpers -----
  const focusInput = () => setFocusTick((n) => n + 1);

  const postAssistantForStep = (step: InterviewStep) => {
    if (!project) return;
    if (QUESTION_STEPS.includes(step)) {
      addMessage(project.id, {
        role: "assistant",
        content: t(`questions.${step}.question`),
        kind: "question",
        step,
      });
    } else if (step === "ready") {
      addMessage(project.id, {
        role: "assistant",
        content: "",
        kind: "ready",
        step: "ready",
      });
    }
  };

  // ----- user actions -----
  const handleSend = (text: string) => {
    if (!project) return;
    addMessage(project.id, { role: "user", content: text });
    setPrefill(undefined);
    setIsTyping(true);
    const next = nextStepAfter(currentStep);
    window.setTimeout(() => {
      advanceStep(project.id);
      postAssistantForStep(next);
      setIsTyping(false);
      focusInput();
    }, 900);
  };

  const handleSkipQuestion = () => {
    if (!project) return;
    setIsTyping(true);
    const next = nextStepAfter(currentStep);
    window.setTimeout(() => {
      advanceStep(project.id);
      postAssistantForStep(next);
      setIsTyping(false);
      focusInput();
    }, 600);
  };

  const handleStartInterview = () => {
    if (!project) return;
    setProjectStep(project.id, "idea");
    addMessage(project.id, {
      role: "assistant",
      content: t("questions.idea.question"),
      kind: "question",
      step: "idea",
    });
    focusInput();
  };

  const handleSuggestedClick = (text: string) => {
    if (!project) return;
    handleStartInterview();
    setPrefill(text);
  };

  const handleGenerate = async () => {
    if (!project) return;
    setProjectStatus(project.id, "generating");
    setProjectStep(project.id, "generating");
    await generatePRD(project); // no-op stub, kept for realism
    window.setTimeout(() => {
      if (!project) return;
      setPRD(project.id, SAMPLE_PRD_MARKDOWN);
      setProjectStatus(project.id, "ready");
      setProjectStep(project.id, "finished");
      addMessage(project.id, {
        role: "assistant",
        content: "",
        kind: "finished",
        step: "finished",
      });
      onTogglePrdMobile(true);
    }, 3500);
  };

  const handleViewPrd = () => {
    onTogglePrdMobile(true);
  };

  const handleStartNew = () => {
    startNewPRD();
  };

  // ----- header actions -----
  const handleBack = () => setView("dashboard");

  const handleCopyPrd = async () => {
    if (!project) return;
    if (!project.prdContent) {
      toast.info(t("empty.title"));
      return;
    }
    try {
      await navigator.clipboard.writeText(project.prdContent);
      toast.success(tCommon("copied"));
    } catch {
      toast.error(tCommon("error"));
    }
  };

  const handleExport = () => {
    toast.info(tPrd("toolbar.exportDisabled"));
  };

  const startEditTitle = () => {
    if (!project) return;
    setTitleDraft(project.title || "");
    setIsEditingTitle(true);
  };

  const commitTitle = () => {
    if (!project) return;
    const trimmed = titleDraft.trim();
    if (trimmed && trimmed !== project.title) {
      renameProject(project.id, trimmed);
    }
    setIsEditingTitle(false);
  };

  const cancelTitle = () => setIsEditingTitle(false);

  // ----- empty state (no project) -----
  if (!project) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <EmptyState
          icon={<FileText className="size-6" />}
          title={t("empty.title")}
          description={t("empty.description")}
          compact
          action={
            <Button
              onClick={() => startNewPRD()}
              className="bg-brand text-brand-foreground hover:bg-brand/90"
            >
              <SquarePen className="size-4" />
              {tNav("newPrd")}
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div
      className="flex h-full min-h-0 flex-col bg-background"
      aria-busy={isTyping || isGenerating}
    >
      {/* Header (sticky) */}
      <header className="sticky top-0 z-10 shrink-0 border-b bg-background/95 px-3 py-2.5 backdrop-blur sm:px-4">
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            className="size-8 md:hidden"
            onClick={handleBack}
            aria-label={t("header.back")}
          >
            <ArrowLeft className="size-4" />
          </Button>

          {/* Title (editable) */}
          <div className="min-w-0 flex-1">
            {isEditingTitle ? (
              <Input
                ref={titleInputRef}
                value={titleDraft}
                onChange={(e) => setTitleDraft(e.target.value)}
                onBlur={commitTitle}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    commitTitle();
                  } else if (e.key === "Escape") {
                    e.preventDefault();
                    cancelTitle();
                  }
                }}
                className="h-8 text-sm"
                aria-label={tCommon("rename")}
              />
            ) : (
              <button
                type="button"
                onClick={startEditTitle}
                className="group flex min-w-0 items-center gap-1.5 rounded-md px-1 py-0.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                title={tCommon("rename")}
              >
                <span className="truncate text-sm font-semibold tracking-tight">
                  {project.title || t("header.untitled")}
                </span>
                <Pencil className="size-3 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
            )}
          </div>

          {/* Action cluster */}
          <div className="flex shrink-0 items-center gap-0.5">
            {/* View PRD (mobile only) */}
            <Button
              variant={showPrdMobile ? "secondary" : "ghost"}
              size="sm"
              className="lg:hidden"
              onClick={() => onTogglePrdMobile(!showPrdMobile)}
            >
              <FileText className="size-4" />
              <span className="hidden sm:inline">{t("finished.viewPrd")}</span>
            </Button>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  onClick={handleCopyPrd}
                  aria-label={t("header.copy")}
                >
                  <Copy className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                {t("header.copy")}
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  onClick={handleExport}
                  aria-label={t("header.export")}
                >
                  <Download className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                {t("header.export")}
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  onClick={handleStartNew}
                  aria-label={t("header.newChat")}
                >
                  <SquarePen className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                {t("header.newChat")}
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Interview progress */}
        {currentStep !== "finished" && (
          <div className="mt-2">
            <InterviewProgress currentStep={currentStep} />
          </div>
        )}
      </header>

      {/* Messages */}
      <div
        className="min-h-0 flex-1 overflow-y-auto scrollbar-thin"
        aria-live="polite"
        aria-label={t("header.project")}
      >
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-3 py-6 sm:px-5">
          {messages.length === 0 ? (
            <div className="flex flex-1 items-center justify-center py-16">
              <p className="text-sm text-muted-foreground">
                {t("skeleton")}
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <ChatMessageBubble
                key={message.id}
                message={message}
                onSuggestedClick={handleSuggestedClick}
                onStartInterview={handleStartInterview}
                onSkipQuestion={handleSkipQuestion}
                onGenerate={handleGenerate}
                onViewPrd={handleViewPrd}
                onStartNew={handleStartNew}
              />
            ))
          )}

          <AnimatePresence>
            {isTyping && (
              <div className="flex w-full justify-start">
                <TypingIndicator />
              </div>
            )}
          </AnimatePresence>

          <div ref={messagesEndRef} aria-hidden="true" />
        </div>
      </div>

      {/* Input */}
      <div className="shrink-0 border-t bg-background/95 px-3 py-3 backdrop-blur sm:px-5">
        <div className="mx-auto w-full max-w-3xl">
          <ChatInput
            onSend={handleSend}
            disabled={isInputDisabled}
            generating={isGenerating}
            placeholder={inputPlaceholder}
            defaultValue={prefill}
            autoFocusKey={focusTick}
          />
          <div className="mt-1.5 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
            <Check className="size-3 text-brand" aria-hidden="true" />
            <span>{t("input.hint")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
