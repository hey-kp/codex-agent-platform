import type { RunId } from "@codex-agent/shared";

export interface BaseEvent {
  runId: RunId;
  timestamp: string;
}

export interface RunStartedEvent extends BaseEvent {
  type: "run.started";
}

export interface RunProgressEvent extends BaseEvent {
  type: "run.progress";
  message: string;
}

export interface RunWaitingApprovalEvent extends BaseEvent {
  type: "run.waiting_approval";
  reason: string;
}

export interface ToolCalledEvent extends BaseEvent {
  type: "tool.called";
  toolName: string;
}

export interface ToolCompletedEvent extends BaseEvent {
  type: "tool.completed";
  toolName: string;
}

export interface ArtifactCreatedEvent extends BaseEvent {
  type: "artifact.created";
  path: string;
}

export interface RunCompletedEvent extends BaseEvent {
  type: "run.completed";
  output: string;
}

export interface RunFailedEvent extends BaseEvent {
  type: "run.failed";
  error: string;
}

export type PlatformEvent =
  | RunStartedEvent
  | RunProgressEvent
  | RunWaitingApprovalEvent
  | ToolCalledEvent
  | ToolCompletedEvent
  | ArtifactCreatedEvent
  | RunCompletedEvent
  | RunFailedEvent;

export function isTerminalEvent(event: PlatformEvent): boolean {
  return event.type === "run.completed" || event.type === "run.failed";
}
