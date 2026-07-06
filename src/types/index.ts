// Core application types for PRD AI

export type Locale = "id" | "en" | "pt" | "tet";

export type ThemePreference = "light" | "dark" | "system";

/** Top-level views rendered inside the single `/` route. */
export type View = "landing" | "login" | "dashboard" | "chat" | "history" | "settings";

/** Views that live inside the authenticated app shell (sidebar + topbar). */
export type AppView = "dashboard" | "chat" | "history" | "settings";

export type Plan = "free" | "pro" | "team";

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  plan: Plan;
}

export type MessageRole = "user" | "assistant" | "system";

export type MessageStatus = "sending" | "sent" | "error";

export type MessageKind =
  | "text"
  | "welcome"
  | "question"
  | "ready"
  | "generating"
  | "finished";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: number;
  status?: MessageStatus;
  kind?: MessageKind;
  /** Optional interview step this message belongs to. */
  step?: InterviewStep;
}

/** The ordered AI interview flow steps. */
export type InterviewStep =
  | "welcome"
  | "idea"
  | "goal"
  | "users"
  | "features"
  | "problems"
  | "additional"
  | "ready"
  | "generating"
  | "finished";

export type PRDStatus = "draft" | "ready" | "generating";

export interface Project {
  id: string;
  title: string;
  status: PRDStatus;
  currentStep: InterviewStep;
  messages: ChatMessage[];
  prdContent: string;
  prdVersion: string;
  wordCount: number;
  readingTime: number; // in minutes
  createdAt: number;
  updatedAt: number;
}

export type FilterStatus = "all" | "draft" | "ready" | "generating";

export type SortOption = "recent" | "oldest" | "nameAz" | "nameZa";

export interface AppNotification {
  id: string;
  titleKey: string;
  descKey: string;
  read: boolean;
  createdAt: number;
}

export interface LocaleOption {
  code: Locale;
  /** translation key under language.name */
  labelKey: string;
  flag: string;
}
