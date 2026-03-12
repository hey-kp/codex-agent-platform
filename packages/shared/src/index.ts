export type TenantId = string;
export type UserId = string;
export type WorkspaceId = string;
export type ConversationId = string;
export type RunId = string;


export type ApprovalMode = "readonly" | "workspace-write" | "full-auto";
export type RunStatus = "pending" | "running" | "completed" | "failed";

export interface IdContext {
  tenantId: TenantId;
  userId: UserId;
  conversationId: ConversationId;
  runId: RunId;
}

export const PLATFORM_NAME = "codex-agent-platform";
export const ISO_DATE_EXAMPLE = "2026-03-12T00:00:00.000Z";

export function nowIso(): string {
  return new Date().toISOString();
}

export function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${String(value)}`);
}

export class AppError extends Error {
  readonly code: string;
  readonly details?: Record<string, unknown>;

  constructor(code: string, message: string, details?: Record<string, unknown>) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.details = details;
  }
}
