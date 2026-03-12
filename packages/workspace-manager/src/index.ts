import { mkdir } from "node:fs/promises";
import path from "node:path";
import type { RunId, TenantId, UserId } from "@codex-agent/shared";
import { AppError } from "@codex-agent/shared";

export interface PrepareRunInput {
  tenantId: TenantId;
  userId: UserId;
  runId: RunId;
}

export interface PreparedRunPaths {
  runtimeRoot: string;
  userHomePath: string;
  userCodexPath: string;
  userSkillsPath: string;
  runWorkspacePath: string;
  runCodexPath: string;
  runSkillsPath: string;
  repoPath: string;
  attachmentsPath: string;
}

export function userHomePath(baseDir: string, tenantId: TenantId, userId: UserId): string {
  assertSafeId("tenantId", tenantId);
  assertSafeId("userId", userId);
  return path.resolve(baseDir, "runtime", "tenants", tenantId, "users", userId, "home");
}

export function runWorkspacePath(baseDir: string, runId: RunId): string {
  assertSafeId("runId", runId);
  return path.resolve(baseDir, "runtime", "runs", runId, "workspace");
}

export class WorkspaceManager {
  private readonly baseDir: string;

  constructor(baseDir: string) {
    this.baseDir = path.resolve(baseDir);
  }

  async prepareRun(input: PrepareRunInput): Promise<PreparedRunPaths> {
    const runtimeRoot = path.resolve(this.baseDir, "runtime");

    const userHome = userHomePath(this.baseDir, input.tenantId, input.userId);
    const userCodex = path.join(userHome, ".codex");
    const userSkills = path.join(userHome, ".agents", "skills");

    const runWorkspace = runWorkspacePath(this.baseDir, input.runId);
    const runCodex = path.join(runWorkspace, ".codex");
    const runSkills = path.join(runWorkspace, ".agents", "skills");
    const repo = path.join(runWorkspace, "repo");
    const attachments = path.join(runWorkspace, "attachments");

    await Promise.all([
      ensureDir(runtimeRoot),
      ensureDir(userCodex),
      ensureDir(userSkills),
      ensureDir(runCodex),
      ensureDir(runSkills),
      ensureDir(repo),
      ensureDir(attachments)
    ]);

    return {
      runtimeRoot,
      userHomePath: userHome,
      userCodexPath: userCodex,
      userSkillsPath: userSkills,
      runWorkspacePath: runWorkspace,
      runCodexPath: runCodex,
      runSkillsPath: runSkills,
      repoPath: repo,
      attachmentsPath: attachments
    };
  }
}

async function ensureDir(dirPath: string): Promise<void> {
  await mkdir(dirPath, { recursive: true });
}

function assertSafeId(field: string, value: string): void {
  if (!/^[a-zA-Z0-9._-]+$/.test(value)) {
    throw new AppError("INVALID_ID", `Invalid ${field}: "${value}"`, { field, value });
  }
}
