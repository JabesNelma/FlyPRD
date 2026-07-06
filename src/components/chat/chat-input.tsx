"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { ArrowUp, Square } from "lucide-react";
import { useAutosizeTextarea } from "@/hooks/use-autosize-textarea";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  /** Called with the trimmed message text when the user sends. */
  onSend: (text: string) => void;
  disabled?: boolean;
  /** Whether the AI is currently generating the PRD (shows Stop icon). */
  generating?: boolean;
  placeholder?: string;
  /** Optional initial value (used by suggested chips / quick replies). */
  defaultValue?: string;
  /**
   * When this value changes (and is not undefined), the textarea is
   * re-focused. Use a counter that the parent increments.
   */
  autoFocusKey?: unknown;
  className?: string;
}

/**
 * Auto-growing textarea with a brand send button. Enter sends, Shift+Enter
 * inserts a newline. The button shows a Stop icon while generating.
 */
export function ChatInput({
  onSend,
  disabled,
  generating,
  placeholder,
  defaultValue,
  autoFocusKey,
  className,
}: ChatInputProps) {
  const t = useTranslations("chat.input");
  const { ref, resize } = useAutosizeTextarea(240);
  const [value, setValue] = React.useState(defaultValue ?? "");

  // Keep textarea in sync if a new default value arrives (e.g. chip click).
  React.useEffect(() => {
    if (defaultValue !== undefined) {
      setValue(defaultValue);
      // Resize after the new value lands.
      requestAnimationFrame(resize);
    }
  }, [defaultValue, resize]);

  // Re-focus whenever the parent signals (after each assistant turn).
  React.useEffect(() => {
    if (autoFocusKey !== undefined) {
      ref.current?.focus();
    }
  }, [autoFocusKey, ref]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
    requestAnimationFrame(resize);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const buttonLabel = generating ? t("stop") : t("send");

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "relative flex items-end gap-2 rounded-2xl border bg-card p-2 shadow-sm transition-colors",
        "focus-within:border-brand/60 focus-within:ring-2 focus-within:ring-brand/15",
        disabled && "opacity-70",
        className,
      )}
    >
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          resize();
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder ?? t("placeholder")}
        disabled={disabled}
        rows={1}
        aria-label={t("placeholder")}
        className={cn(
          "max-h-60 min-h-[1.5rem] flex-1 resize-none border-0 bg-transparent px-2 py-2 text-sm leading-relaxed outline-none",
          "placeholder:text-muted-foreground/70 disabled:cursor-not-allowed",
          "scrollbar-thin",
        )}
      />
      <button
        type="submit"
        disabled={disabled || (!generating && value.trim().length === 0)}
        aria-label={buttonLabel}
        className={cn(
          "inline-flex size-9 shrink-0 items-center justify-center rounded-xl transition-all outline-none",
          "focus-visible:ring-2 focus-visible:ring-brand/40",
          generating
            ? "bg-muted text-muted-foreground hover:bg-muted/80"
            : "bg-brand text-brand-foreground hover:bg-brand/90 disabled:opacity-40",
        )}
      >
        {generating ? (
          <Square className="size-4 fill-current" aria-hidden="true" />
        ) : (
          <ArrowUp className="size-4" aria-hidden="true" />
        )}
      </button>
    </form>
  );
}
