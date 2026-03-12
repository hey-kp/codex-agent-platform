
export interface LarkIdentity {
  //
  externalUserId: string;
  externalTenantId?: string;
  displayName?: string;
}

export interface AttachmentRef {
  id: string;
  name: string;
  mimeType: string;
  sizeBytes?: number;
}

export interface InboundMessage {
  //
  messageId: string;
  conversationId: string;
  conversationType: "dm" | "group";
  text?: string;
  attachments?: AttachmentRef[];
  sender: LarkIdentity;
  raw: unknown;
}

export interface OutboundMessage {
  //
  conversationId: string;
  text: string;
}

export interface PatchMessageInput {
  //
  conversationId: string;
  messageId: string;
  text: string;
}

export interface DownloadedAttachment {
  localPath: string;
  originalName: string;
  mimeType: string;
}

export interface LarkClient {
  verifyWebhook(request: unknown): Promise<boolean>;
  parseInbound(request: unknown): Promise<InboundMessage>;
  sendMessage(input: OutboundMessage): Promise<void>;
  patchMessage(input: PatchMessageInput): Promise<void>;
  downloadAttachment(ref: AttachmentRef): Promise<DownloadedAttachment>;
}
