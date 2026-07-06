"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { ChatConversation } from "@/components/chat/chat-conversation";
import { PrdViewer } from "@/components/chat/prd-viewer";
import { useAppStore, useCurrentProject } from "@/hooks/use-app-store";
import { SAMPLE_PRD_MARKDOWN } from "@/constants";

/**
 * The chat page split-layout container. On `lg:` and up: two columns —
 * conversation on the left (`flex-1`), PRD viewer on the right
 * (`w-[44%] xl:w-[42%]` with a left border). Below `lg:` the conversation
 * fills the screen and the PRD viewer slides in from the right inside a Sheet.
 *
 * Renders inside AppLayout's <main className="min-h-0 flex-1 overflow-hidden">.
 * The root is `h-full` — no page-level scroll, only internal panels scroll.
 */
export function ChatPage() {
  const t = useTranslations("common");
  const project = useCurrentProject();
  const [showPrdMobile, setShowPrdMobile] = React.useState(false);

  const setPRD = useAppStore((s) => s.setPRD);
  const setProjectStatus = useAppStore((s) => s.setProjectStatus);
  const setProjectStep = useAppStore((s) => s.setProjectStep);

  // Re-run the simulated PRD generation. Used by the PRD viewer's regenerate
  // button. The full interview-driven flow lives in ChatConversation; this is
  // a shortcut that flips status to "generating", waits, then restores the
  // sample content.
  const handleRegenerate = () => {
    if (!project) return;
    setProjectStatus(project.id, "generating");
    setProjectStep(project.id, "generating");
    window.setTimeout(() => {
      if (!project) return;
      setPRD(project.id, SAMPLE_PRD_MARKDOWN);
      setProjectStatus(project.id, "ready");
      setProjectStep(project.id, "finished");
    }, 3500);
  };

  return (
    <div className="h-full">
      <div className="flex h-full w-full">
        {/* Conversation (always visible) */}
        <div className="h-full min-w-0 flex-1">
          <ChatConversation
            showPrdMobile={showPrdMobile}
            onTogglePrdMobile={setShowPrdMobile}
          />
        </div>

        {/* PRD viewer (desktop) */}
        <aside className="hidden h-full w-[44%] shrink-0 border-l lg:block xl:w-[42%]">
          {project ? (
            <PrdViewer project={project} onRegenerate={handleRegenerate} />
          ) : null}
        </aside>
      </div>

      {/* PRD viewer (mobile Sheet) */}
      <Sheet open={showPrdMobile} onOpenChange={setShowPrdMobile}>
        <SheetContent side="right" className="w-full p-0 sm:max-w-md">
          <SheetTitle className="sr-only">{t("view")}</SheetTitle>
          {project ? (
            <PrdViewer project={project} onRegenerate={handleRegenerate} />
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}
