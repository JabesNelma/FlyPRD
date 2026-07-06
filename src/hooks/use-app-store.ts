"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  AppNotification,
  ChatMessage,
  InterviewStep,
  Locale,
  PRDStatus,
  Project,
  User,
  View,
} from "@/types";
import {
  DEMO_NOTIFICATIONS,
  INTERVIEW_STEPS,
  SAMPLE_PRD_MARKDOWN,
  WORDS_PER_MINUTE,
} from "@/constants";

function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function readingTime(text: string): number {
  const words = countWords(text);
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

const now = Date.now();

function makeDemoProjects(): Project[] {
  return [
    {
      id: "demo-1",
      title: "Aplikasi Manajemen Tugas Tim Remote",
      status: "ready",
      currentStep: "finished",
      messages: [],
      prdContent: SAMPLE_PRD_MARKDOWN,
      prdVersion: "1.0",
      wordCount: countWords(SAMPLE_PRD_MARKDOWN),
      readingTime: readingTime(SAMPLE_PRD_MARKDOWN),
      createdAt: now - 1000 * 60 * 60 * 24 * 2,
      updatedAt: now - 1000 * 60 * 60 * 5,
    },
    {
      id: "demo-2",
      title: "Platform E-learning untuk UMKM",
      status: "draft",
      currentStep: "features",
      messages: [],
      prdContent: "",
      prdVersion: "0.1",
      wordCount: 0,
      readingTime: 0,
      createdAt: now - 1000 * 60 * 60 * 24,
      updatedAt: now - 1000 * 60 * 60 * 3,
    },
    {
      id: "demo-3",
      title: "Marketplace Produk Lokal",
      status: "generating",
      currentStep: "generating",
      messages: [],
      prdContent: "",
      prdVersion: "0.1",
      wordCount: 0,
      readingTime: 0,
      createdAt: now - 1000 * 60 * 60 * 6,
      updatedAt: now - 1000 * 60 * 30,
    },
    {
      id: "demo-4",
      title: "App Kesehatan Mental Mahasiswa",
      status: "ready",
      currentStep: "finished",
      messages: [],
      prdContent: SAMPLE_PRD_MARKDOWN,
      prdVersion: "1.2",
      wordCount: countWords(SAMPLE_PRD_MARKDOWN),
      readingTime: readingTime(SAMPLE_PRD_MARKDOWN),
      createdAt: now - 1000 * 60 * 60 * 24 * 5,
      updatedAt: now - 1000 * 60 * 60 * 24 * 1,
    },
  ];
}

interface AppState {
  /* ----------------------------- navigation ----------------------------- */
  view: View;
  setView: (view: View) => void;
  /** Navigate to a view. Convenience wrapper. */
  navigate: (view: View) => void;
  /** Go to the landing page (e.g. after logout). */
  goHome: () => void;
  /** Enter the authenticated app (e.g. after login). */
  enterApp: () => void;

  /* ------------------------------- locale ------------------------------- */
  locale: Locale;
  setLocale: (locale: Locale) => void;

  /* ------------------------------- user --------------------------------- */
  user: User | null;
  setUser: (user: User | null) => void;

  /* --------------------------- mobile sidebar --------------------------- */
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;

  /* ------------------------------ projects ------------------------------ */
  projects: Project[];
  selectedProjectId: string | null;
  selectProject: (id: string | null) => void;
  /** Create a new empty project, select it, and navigate to chat. */
  startNewPRD: () => string;
  /** Open an existing project (select + navigate to chat). */
  openProject: (id: string) => void;
  updateProject: (id: string, patch: Partial<Project>) => void;
  renameProject: (id: string, title: string) => void;
  deleteProject: (id: string) => void;
  duplicateProject: (id: string) => string;

  /* -------------------------------- chat -------------------------------- */
  addMessage: (
    projectId: string,
    message: Omit<ChatMessage, "id" | "createdAt"> &
      Partial<Pick<ChatMessage, "id" | "createdAt">>,
  ) => string;
  updateMessage: (
    projectId: string,
    messageId: string,
    patch: Partial<ChatMessage>,
  ) => void;
  setPRD: (
    projectId: string,
    content: string,
    wordCount?: number,
    readingTimeMins?: number,
  ) => void;
  setProjectStatus: (projectId: string, status: PRDStatus) => void;
  setProjectStep: (projectId: string, step: InterviewStep) => void;
  /** Advance the interview to the next step. */
  advanceStep: (projectId: string) => void;

  /* --------------------------- notifications ---------------------------- */
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      /* navigation */
      view: "landing",
      setView: (view) => set({ view }),
      navigate: (view) => set({ view }),
      goHome: () => set({ view: "landing" }),
      enterApp: () => set({ view: "dashboard" }),

      /* locale (persisted) */
      locale: "id",
      setLocale: (locale) => set({ locale }),

      /* user */
      user: null,
      setUser: (user) => set({ user }),

      /* mobile sidebar */
      mobileNavOpen: false,
      setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),

      /* projects */
      projects: makeDemoProjects(),
      selectedProjectId: "demo-1",
      selectProject: (id) => set({ selectedProjectId: id }),
      startNewPRD: () => {
        const id = uid();
        const project: Project = {
          id,
          title: "",
          status: "draft",
          currentStep: "welcome",
          messages: [],
          prdContent: "",
          prdVersion: "0.1",
          wordCount: 0,
          readingTime: 0,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        set((state) => ({
          projects: [project, ...state.projects],
          selectedProjectId: id,
          view: "chat",
          mobileNavOpen: false,
        }));
        return id;
      },
      openProject: (id) =>
        set({ selectedProjectId: id, view: "chat", mobileNavOpen: false }),
      updateProject: (id, patch) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id
              ? { ...p, ...patch, updatedAt: Date.now() }
              : p,
          ),
        })),
      renameProject: (id, title) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, title, updatedAt: Date.now() } : p,
          ),
        })),
      deleteProject: (id) =>
        set((state) => {
          const projects = state.projects.filter((p) => p.id !== id);
          const selectedProjectId =
            state.selectedProjectId === id
              ? projects[0]?.id ?? null
              : state.selectedProjectId;
          return { projects, selectedProjectId };
        }),
      duplicateProject: (id) => {
        const source = get().projects.find((p) => p.id === id);
        const newId = uid();
        if (!source) return newId;
        const copy: Project = {
          ...source,
          id: newId,
          title: `${source.title} (copy)`,
          status: "draft",
          currentStep: source.currentStep,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        set((state) => ({ projects: [copy, ...state.projects] }));
        return newId;
      },

      /* chat */
      addMessage: (projectId, message) => {
        const id = message.id ?? uid();
        const fullMessage: ChatMessage = {
          id,
          createdAt: message.createdAt ?? Date.now(),
          role: message.role,
          content: message.content,
          status: message.status,
          kind: message.kind,
          step: message.step,
        };
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  messages: [...p.messages, fullMessage],
                  updatedAt: Date.now(),
                }
              : p,
          ),
        }));
        return id;
      },
      updateMessage: (projectId, messageId, patch) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  messages: p.messages.map((m) =>
                    m.id === messageId ? { ...m, ...patch } : m,
                  ),
                  updatedAt: Date.now(),
                }
              : p,
          ),
        })),
      setPRD: (projectId, content, wordCount, readingTimeMins) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  prdContent: content,
                  wordCount: wordCount ?? countWords(content),
                  readingTime: readingTimeMins ?? readingTime(content),
                  updatedAt: Date.now(),
                }
              : p,
          ),
        })),
      setProjectStatus: (projectId, status) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId ? { ...p, status, updatedAt: Date.now() } : p,
          ),
        })),
      setProjectStep: (projectId, step) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId ? { ...p, currentStep: step, updatedAt: Date.now() } : p,
          ),
        })),
      advanceStep: (projectId) => {
        const project = get().projects.find((p) => p.id === projectId);
        if (!project) return;
        const idx = INTERVIEW_STEPS.indexOf(project.currentStep);
        const next = INTERVIEW_STEPS[Math.min(idx + 1, INTERVIEW_STEPS.length - 1)];
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId ? { ...p, currentStep: next, updatedAt: Date.now() } : p,
          ),
        }));
      },

      /* notifications */
      notifications: DEMO_NOTIFICATIONS,
      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n,
          ),
        })),
      markAllNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),
    }),
    {
      name: "prd-ai-store",
      // Only persist locale + user; projects are re-seeded for the demo.
      partialize: (state) => ({ locale: state.locale, user: state.user }),
    },
  ),
);

/* ----------------------------- derived selectors --------------------------- */

/** Get the currently selected project (reactive). */
export function useCurrentProject(): Project | null {
  return useAppStore((state) => {
    if (!state.selectedProjectId) return null;
    return state.projects.find((p) => p.id === state.selectedProjectId) ?? null;
  });
}
