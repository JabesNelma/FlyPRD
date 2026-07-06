"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import {
  Copy,
  Download,
  FileText,
  RefreshCw,
  Share2,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { EmptyState } from "@/components/common/empty-state";
import { MarkdownViewer } from "@/components/common/markdown-viewer";
import { GeneratingOverlay } from "@/components/chat/generating-overlay";
import { generatePRD, sharePRD } from "@/lib/placeholder";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface PrdViewerProps {
  project: Project;
  /** Trigger generation again (re-run the simulated flow). */
  onRegenerate?: () => void;
  className?: string;
}

/**
 * Right-panel PRD viewer. Sticky toolbar (title, version, reading time, word
 * count + action buttons) on top of a scrollable markdown body. Shows a
 * {@link GeneratingOverlay} while the PRD is being generated, or an
 * {@link EmptyState} if no PRD exists yet.
 */
export function PrdViewer({ project, onRegenerate, className }: PrdViewerProps) {
  const t = useTranslations("prd");
  const tCommon = useTranslations("common");

  const isGenerating =
    project.status === "generating" || project.currentStep === "generating";
  const hasContent = project.prdContent.trim().length > 0;
  const isReady = project.status === "ready" && hasContent;

  const handleCopy = async () => {
    if (!hasContent) {
      toast.info(t("empty.title"));
      return;
    }
    try {
      await navigator.clipboard.writeText(project.prdContent);
      toast.success(t("toolbar.copied"));
    } catch {
      toast.error(tCommon("error"));
    }
  };

  const handleExport = () => {
    toast.info(t("toolbar.exportDisabled"));
  };

  const handleShare = async () => {
    await sharePRD(project.prdContent);
    toast.info(tCommon("comingSoon"));
  };

  const handleRegenerate = async () => {
    await generatePRD(project);
    onRegenerate?.();
  };

  return (
    <div
      className={cn(
        "flex h-full min-h-0 flex-col bg-background",
        className,
      )}
      aria-label={t("title")}
    >
      {/* Sticky toolbar */}
      <header className="sticky top-0 z-10 shrink-0 border-b bg-background/95 backdrop-blur">
        <div className="flex items-start gap-3 px-4 py-3 sm:px-5">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
            <FileText className="size-[1.05rem]" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-sm font-semibold tracking-tight">
                {project.title || t("defaultTitle")}
              </h2>
              {isReady && (
                <Badge className="bg-brand text-brand-foreground hover:bg-brand/90">
                  {t("ready.badge")}
                </Badge>
              )}
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-muted-foreground">
              <span>
                {t("version")} {project.prdVersion}
              </span>
              {project.readingTime > 0 && (
                <span>
                  {t("readingTime")}: {project.readingTime} {t("min")}
                </span>
              )}
              {project.wordCount > 0 && (
                <span>
                  {project.wordCount} {t("words")}
                </span>
              )}
            </div>
          </div>

          {/* Action cluster */}
          <div className="flex shrink-0 items-center gap-0.5">
            <ToolbarButton
              label={t("toolbar.copy")}
              icon={<Copy className="size-4" />}
              onClick={handleCopy}
            />
            <ToolbarButton
              label={t("toolbar.export")}
              icon={<Download className="size-4" />}
              onClick={handleExport}
            />
            <ToolbarButton
              label={t("toolbar.share")}
              icon={<Share2 className="size-4" />}
              onClick={handleShare}
            />
            <ToolbarButton
              label={t("toolbar.regenerate")}
              icon={<RefreshCw className="size-4" />}
              onClick={handleRegenerate}
              disabled={isGenerating}
            />
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="min-h-0 flex-1 overflow-y-auto scrollbar-thin">
        {isGenerating ? (
          <GeneratingOverlay />
        ) : !hasContent ? (
          <div className="p-4 sm:p-6">
            <EmptyState
              icon={<Sparkles className="size-6" />}
              title={t("empty.title")}
              description={t("empty.description")}
              compact
              className="h-full"
            />
            <p className="mt-3 text-center text-xs text-muted-foreground">
              {t("empty.hint")}
            </p>
          </div>
        ) : (
          <MarkdownViewer
            content={project.prdContent}
            className="px-4 py-6 sm:px-6"
          />
        )}
      </div>
    </div>
  );
}

/* --------------------------------- bits ---------------------------------- */

function ToolbarButton({
  label,
  icon,
  onClick,
  disabled,
}: {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-muted-foreground hover:bg-accent hover:text-foreground"
          onClick={onClick}
          disabled={disabled}
          aria-label={label}
        >
          {icon}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">{label}</TooltipContent>
    </Tooltip>
  );
}
