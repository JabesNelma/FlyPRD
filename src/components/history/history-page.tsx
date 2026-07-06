"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { formatDistanceToNow } from "date-fns";
import type { Locale } from "date-fns";
import { id as idLocale, enUS, ptBR } from "date-fns/locale";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  FileText,
  FolderOpen,
  History,
  Inbox,
  MoreHorizontal,
  Pencil,
  Search,
  SearchX,
  SquarePen,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { useAppStore } from "@/hooks/use-app-store";
import {
  deleteProject as deleteProjectApi,
  duplicateProject as duplicateProjectApi,
  renameProject as renameProjectApi,
} from "@/lib/placeholder";
import { HISTORY_PAGE_SIZE } from "@/constants";
import type { FilterStatus, Project, SortOption } from "@/types";

import { PageHeader } from "@/components/common/page-header";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";

/* -------------------------------- helpers -------------------------------- */

function localeToDateFns(locale: "id" | "en" | "pt" | "tet"): Locale {
  switch (locale) {
    case "en":
      return enUS;
    case "pt":
      return ptBR;
    case "id":
    case "tet":
    default:
      return idLocale;
  }
}

const STATUS_BADGE_CLASS: Record<Project["status"], string> = {
  ready: "bg-brand text-brand-foreground",
  draft: "bg-muted text-muted-foreground",
  generating:
    "bg-amber-500/15 text-amber-700 border-amber-500/25 dark:text-amber-400",
};

/* ------------------------------ HistoryCard ------------------------------ */

interface HistoryCardProps {
  project: Project;
  index: number;
  onOpen: (id: string) => void;
  onRename: (project: Project) => void;
  onDuplicate: (project: Project) => void;
  onDelete: (project: Project) => void;
}

function HistoryCard({
  project,
  index,
  onOpen,
  onRename,
  onDuplicate,
  onDelete,
}: HistoryCardProps) {
  const t = useTranslations("history");
  const tPrd = useTranslations("prd");
  const tCommon = useTranslations("common");
  const locale = useAppStore((s) => s.locale);
  const dateLocale = localeToDateFns(locale);

  const title = project.title.trim() || tPrd("defaultTitle");
  const updatedLabel = `${t("card.updated")} ${formatDistanceToNow(
    project.updatedAt,
    { addSuffix: true, locale: dateLocale },
  )}`;
  const isReady = project.status === "ready";

  const statusLabel: Record<Project["status"], string> = {
    ready: t("card.ready"),
    draft: t("card.draft"),
    generating: t("card.generating"),
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
      transition={{ duration: 0.2, delay: Math.min(index * 0.05, 0.3), ease: "easeOut" }}
    >
      <Card className="group h-full gap-4 py-5 transition-shadow hover:shadow-md">
        <CardHeader className="gap-2">
          <div className="flex items-center justify-between gap-2">
            <Badge
              className={cn("border-transparent", STATUS_BADGE_CLASS[project.status])}
            >
              {statusLabel[project.status]}
            </Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 text-muted-foreground hover:text-foreground"
                  aria-label={tCommon("more")}
                >
                  <MoreHorizontal className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuItem onClick={() => onOpen(project.id)}>
                  <FolderOpen />
                  {t("card.open")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onRename(project)}>
                  <Pencil />
                  {t("card.rename")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onDuplicate(project)}>
                  <Copy />
                  {t("card.duplicate")}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => onDelete(project)}
                >
                  <Trash2 />
                  {t("card.delete")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <CardTitle
            className="line-clamp-2 text-base font-semibold"
            title={title}
          >
            {title}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Clock className="size-3.5 shrink-0" />
              <span className="truncate">{updatedLabel}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <FileText className="size-3.5 shrink-0" />
              <span>{t("card.words", { count: project.wordCount })}</span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="mt-auto">
          <Button
            onClick={() => onOpen(project.id)}
            className="w-full bg-brand text-brand-foreground hover:bg-brand/90"
          >
            {isReady ? (
              <>
                <FolderOpen />
                {t("card.open")}
              </>
            ) : (
              <>
                <SquarePen />
                {t("card.continue")}
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

/* ------------------------------ Card skeleton ----------------------------- */

function HistoryCardSkeleton() {
  return (
    <Card className="h-full gap-4 py-5">
      <CardHeader className="gap-2">
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="size-8 rounded-md" />
        </div>
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-5 w-1/2" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="mt-2 h-3 w-1/3" />
      </CardContent>
      <CardFooter className="mt-auto">
        <Skeleton className="h-9 w-full rounded-md" />
      </CardFooter>
    </Card>
  );
}

/* ------------------------------ RenameDialog ------------------------------ */

interface RenameDialogProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function RenameDialog({ project, open, onOpenChange }: RenameDialogProps) {
  const t = useTranslations("history");
  const renameProject = useAppStore((s) => s.renameProject);
  const [value, setValue] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    if (open && project) {
      setValue(project.title);
      setSaving(false);
    }
  }, [open, project]);

  const handleSave = async () => {
    if (!project) return;
    const trimmed = value.trim();
    if (!trimmed || trimmed === project.title) {
      onOpenChange(false);
      return;
    }
    setSaving(true);
    try {
      await renameProjectApi(project.id, trimmed);
      renameProject(project.id, trimmed);
      toast.success(t("renamed"));
      onOpenChange(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-md"
        aria-describedby={undefined}
      >
        <DialogHeader>
          <DialogTitle>{t("rename.title")}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-2">
          <Label htmlFor="history-rename-input">{t("rename.label")}</Label>
          <Input
            id="history-rename-input"
            value={value}
            placeholder={t("rename.placeholder")}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSave();
              }
            }}
            autoFocus
          />
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={saving}
          >
            {t("rename.cancel")}
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving || !value.trim()}
            className="bg-brand text-brand-foreground hover:bg-brand/90"
          >
            {t("rename.save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ------------------------------ DeleteDialog ------------------------------ */

interface DeleteDialogProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function DeleteDialog({ project, open, onOpenChange }: DeleteDialogProps) {
  const t = useTranslations("history");
  const deleteProject = useAppStore((s) => s.deleteProject);
  const [deleting, setDeleting] = React.useState(false);

  React.useEffect(() => {
    if (open) setDeleting(false);
  }, [open]);

  const handleConfirm = async () => {
    if (!project) return;
    setDeleting(true);
    try {
      await deleteProjectApi(project.id);
      deleteProject(project.id);
      toast.success(t("deleted"));
      onOpenChange(false);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle>{t("delete.title")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t("delete.description")}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleting}>
            {t("delete.cancel")}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              handleConfirm();
            }}
            disabled={deleting}
            className="bg-destructive text-white hover:bg-destructive/90"
          >
            {t("delete.confirm")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/* ------------------------------- HistoryPage ------------------------------ */

export function HistoryPage() {
  const t = useTranslations("history");
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");

  const projects = useAppStore((s) => s.projects);
  const startNewPRD = useAppStore((s) => s.startNewPRD);
  const openProject = useAppStore((s) => s.openProject);
  const duplicateProject = useAppStore((s) => s.duplicateProject);

  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState<FilterStatus>("all");
  const [sort, setSort] = React.useState<SortOption>("recent");
  const [page, setPage] = React.useState(1);

  const [renameTarget, setRenameTarget] = React.useState<Project | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<Project | null>(null);

  // Brief loading skeleton on first mount (~500ms) to surface the loading state.
  React.useEffect(() => {
    const id = window.setTimeout(() => setLoading(false), 500);
    return () => window.clearTimeout(id);
  }, []);

  // Reset to first page whenever the query / filter / sort changes.
  React.useEffect(() => {
    setPage(1);
  }, [search, filter, sort]);

  // Derived: client-side filter + sort.
  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = projects.filter((p) => {
      const matchesQuery = q ? p.title.toLowerCase().includes(q) : true;
      const matchesFilter = filter === "all" ? true : p.status === filter;
      return matchesQuery && matchesFilter;
    });
    list.sort((a, b) => {
      switch (sort) {
        case "recent":
          return b.updatedAt - a.updatedAt;
        case "oldest":
          return a.updatedAt - b.updatedAt;
        case "nameAz":
          return a.title.localeCompare(b.title);
        case "nameZa":
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });
    return list;
  }, [projects, search, filter, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / HISTORY_PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);

  // Keep the page state in range after deletions shrink the list.
  React.useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const pageItems = React.useMemo(() => {
    const start = (currentPage - 1) * HISTORY_PAGE_SIZE;
    return filtered.slice(start, start + HISTORY_PAGE_SIZE);
  }, [filtered, currentPage]);

  const from =
    filtered.length === 0 ? 0 : (currentPage - 1) * HISTORY_PAGE_SIZE + 1;
  const to = Math.min(currentPage * HISTORY_PAGE_SIZE, filtered.length);

  const hasProjects = projects.length > 0;
  const hasResults = filtered.length > 0;

  const handleDuplicate = React.useCallback(
    async (project: Project) => {
      await duplicateProjectApi(project.id);
      duplicateProject(project.id);
      toast.success(t("duplicated"));
    },
    [duplicateProject, t],
  );

  const goToPage = React.useCallback(
    (next: number) => {
      const clamped = Math.min(Math.max(1, next), totalPages);
      setPage(clamped);
      scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    },
    [totalPages],
  );

  return (
    <div ref={scrollRef} className="h-full overflow-y-auto scrollbar-thin">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          icon={<History className="size-5" />}
          title={t("title")}
          description={t("subtitle")}
          actions={
            <Button
              onClick={() => startNewPRD()}
              className="bg-brand text-brand-foreground hover:bg-brand/90"
            >
              <SquarePen />
              {tNav("newPrd")}
            </Button>
          }
        />

        {/* Toolbar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("search.placeholder")}
              className="pl-9"
              aria-label={tCommon("search")}
            />
          </div>
          <div className="flex items-center gap-2">
            <Select
              value={filter}
              onValueChange={(v) => setFilter(v as FilterStatus)}
            >
              <SelectTrigger className="w-[150px]" aria-label={t("filter.label")}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("filter.all")}</SelectItem>
                <SelectItem value="draft">{t("filter.draft")}</SelectItem>
                <SelectItem value="ready">{t("filter.ready")}</SelectItem>
                <SelectItem value="generating">
                  {t("filter.generating")}
                </SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={sort}
              onValueChange={(v) => setSort(v as SortOption)}
            >
              <SelectTrigger className="w-[170px]" aria-label={t("sort.label")}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">{t("sort.recent")}</SelectItem>
                <SelectItem value="oldest">{t("sort.oldest")}</SelectItem>
                <SelectItem value="nameAz">{t("sort.nameAz")}</SelectItem>
                <SelectItem value="nameZa">{t("sort.nameZa")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results meta */}
        {!loading && hasResults && (
          <p className="mt-4 text-xs text-muted-foreground">
            {t("pagination.showing", {
              from,
              to,
              total: filtered.length,
            })}
          </p>
        )}

        {/* Content */}
        <div className="mt-5">
          {loading ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: HISTORY_PAGE_SIZE }).map((_, i) => (
                <HistoryCardSkeleton key={i} />
              ))}
            </div>
          ) : !hasResults ? (
            hasProjects ? (
              <EmptyState
                icon={<SearchX className="size-6" />}
                title={tCommon("noResults")}
                compact
              />
            ) : (
              <EmptyState
                icon={<Inbox className="size-6" />}
                title={t("empty.title")}
                description={t("empty.description")}
                action={
                  <Button
                    onClick={() => startNewPRD()}
                    className="bg-brand text-brand-foreground hover:bg-brand/90"
                  >
                    <SquarePen />
                    {t("empty.cta")}
                  </Button>
                }
              />
            )
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {pageItems.map((project, index) => (
                    <HistoryCard
                      key={project.id}
                      project={project}
                      index={index}
                      onOpen={openProject}
                      onRename={setRenameTarget}
                      onDuplicate={handleDuplicate}
                      onDelete={setDeleteTarget}
                    />
                  ))}
                </AnimatePresence>
              </div>

              {totalPages > 1 && (
                <div className="mt-8">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => goToPage(currentPage - 1)}
                          disabled={currentPage <= 1}
                          className="gap-1"
                          aria-label={t("pagination.prev")}
                        >
                          <ChevronLeft />
                          <span className="hidden sm:inline">
                            {t("pagination.prev")}
                          </span>
                        </Button>
                      </PaginationItem>
                      <PaginationItem>
                        <span className="px-3 text-sm text-muted-foreground">
                          {t("pagination.page", {
                            page: currentPage,
                            total: totalPages,
                          })}
                        </span>
                      </PaginationItem>
                      <PaginationItem>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => goToPage(currentPage + 1)}
                          disabled={currentPage >= totalPages}
                          className="gap-1"
                          aria-label={t("pagination.next")}
                        >
                          <span className="hidden sm:inline">
                            {t("pagination.next")}
                          </span>
                          <ChevronRight />
                        </Button>
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <RenameDialog
        project={renameTarget}
        open={renameTarget !== null}
        onOpenChange={(o) => {
          if (!o) setRenameTarget(null);
        }}
      />
      <DeleteDialog
        project={deleteTarget}
        open={deleteTarget !== null}
        onOpenChange={(o) => {
          if (!o) setDeleteTarget(null);
        }}
      />
    </div>
  );
}
