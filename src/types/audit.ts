import type { BaseEntity, UUID } from "./common";

export type AuditEntityType = "property" | "lead" | "settings" | "image" | "user";

export type AuditAction =
  | "create"
  | "update"
  | "delete"
  | "publish"
  | "unpublish"
  | "archive"
  | "upload"
  | "reorder"
  | "login";

export interface AuditLog extends BaseEntity {
  actorUserId: UUID;
  entityType: AuditEntityType;
  entityId: UUID | string;
  action: AuditAction;
  metadata?: Record<string, unknown> | null;
}