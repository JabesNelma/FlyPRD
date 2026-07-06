/**
 * Placeholder service layer.
 *
 * Every function here is a stub with a TODO comment. Another engineer will
 * connect real authentication, AI orchestration, database, and APIs later.
 *
 * DO NOT implement real logic here. These exist so the UI can be wired up
 * with clear, typed contracts today.
 */

import type { Project, User } from "@/types";

/* -------------------------------------------------------------------------- */
/*                               Authentication                               */
/* -------------------------------------------------------------------------- */

/**
 * Sign in with Google OAuth.
 * TODO: integrate NextAuth.js Google provider.
 */
export async function handleGoogleLogin(): Promise<User> {
  // TODO: implement real Google OAuth flow.
  await delay(600);
  return {
    id: "demo-user",
    name: "Demo Pengguna",
    email: "demo@prdai.app",
    plan: "free",
  };
}

/**
 * Sign in with Facebook OAuth.
 * TODO: integrate NextAuth.js Facebook provider.
 */
export async function handleFacebookLogin(): Promise<User> {
  // TODO: implement real Facebook OAuth flow.
  await delay(600);
  return {
    id: "demo-user",
    name: "Demo Pengguna",
    email: "demo@prdai.app",
    plan: "free",
  };
}

/**
 * Continue as a guest (no account).
 * TODO: enable guest mode once backend supports anonymous sessions.
 */
export async function handleGuestLogin(): Promise<User> {
  // TODO: implement anonymous/guest session.
  await delay(400);
  return {
    id: "guest",
    name: "Tamu",
    email: "",
    plan: "free",
  };
}

/**
 * Sign the current user out.
 * TODO: clear session / tokens.
 */
export async function logout(): Promise<void> {
  // TODO: implement session teardown.
  await delay(200);
}

/* -------------------------------------------------------------------------- */
/*                                  AI / PRD                                  */
/* -------------------------------------------------------------------------- */

/**
 * Connect to the AI provider (OpenRouter / similar).
 * TODO: initialize streaming AI client and return a connection handle.
 */
export async function connectAI(): Promise<void> {
  // TODO: wire up OpenRouter / AI orchestration client.
  await delay(200);
}

/**
 * Generate a PRD from the collected interview answers.
 * TODO: call AI orchestration with a prompt built from the conversation.
 */
export async function generatePRD(
  _project: Project,
): Promise<{ content: string; wordCount: number; readingTime: number }> {
  // TODO: implement AI PRD generation (streaming).
  await delay(200);
  return { content: "", wordCount: 0, readingTime: 0 };
}

/**
 * Regenerate the PRD for an existing project.
 * TODO: re-run AI generation, optionally with revised answers.
 */
export async function regeneratePRD(
  _project: Project,
): Promise<{ content: string; wordCount: number; readingTime: number }> {
  // TODO: implement regeneration.
  await delay(200);
  return { content: "", wordCount: 0, readingTime: 0 };
}

/* -------------------------------------------------------------------------- */
/*                               Project storage                              */
/* -------------------------------------------------------------------------- */

/**
 * Persist a project to the database.
 * TODO: replace with a real API call / Prisma write.
 */
export async function saveProject(_project: Project): Promise<void> {
  // TODO: POST/PUT project to the backend.
  await delay(150);
}

/**
 * Load the full project history for the current user.
 * TODO: fetch from the database / API.
 */
export async function loadHistory(): Promise<Project[]> {
  // TODO: implement real history fetch.
  await delay(150);
  return [];
}

/**
 * Load a single project by id.
 * TODO: fetch from the database / API.
 */
export async function loadProject(_id: string): Promise<Project | null> {
  // TODO: implement single-project fetch.
  await delay(150);
  return null;
}

/**
 * Rename a project.
 * TODO: PATCH project title.
 */
export async function renameProject(
  _id: string,
  _name: string,
): Promise<void> {
  // TODO: implement rename.
  await delay(150);
}

/**
 * Duplicate a project.
 * TODO: clone the project record server-side.
 */
export async function duplicateProject(_id: string): Promise<Project | null> {
  // TODO: implement duplication.
  await delay(150);
  return null;
}

/**
 * Permanently delete a project.
 * TODO: DELETE project record.
 */
export async function deleteProject(_id: string): Promise<void> {
  // TODO: implement deletion.
  await delay(150);
}

/* -------------------------------------------------------------------------- */
/*                             Export & sharing                               */
/* -------------------------------------------------------------------------- */

/**
 * Export the PRD to a downloadable file.
 * TODO: implement markdown / PDF export.
 */
export async function exportPRD(_content: string): Promise<void> {
  // TODO: implement export (markdown download / PDF render).
  await delay(150);
}

/**
 * Create a shareable link for the PRD.
 * TODO: generate a share token + URL server-side.
 */
export async function sharePRD(_content: string): Promise<string> {
  // TODO: implement sharing.
  await delay(150);
  return "";
}

/* -------------------------------------------------------------------------- */
/*                                  Settings                                  */
/* -------------------------------------------------------------------------- */

/**
 * Persist profile changes.
 * TODO: PATCH user profile.
 */
export async function updateProfile(
  _patch: Partial<Pick<User, "name" | "email" | "avatarUrl">>,
): Promise<void> {
  // TODO: implement profile update.
  await delay(150);
}

/**
 * Permanently delete the user's account.
 * TODO: cascade-delete user data.
 */
export async function deleteAccount(): Promise<void> {
  // TODO: implement account deletion.
  await delay(200);
}

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
