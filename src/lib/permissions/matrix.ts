import type { Role } from "@/types/common";

export type Permission =
  | "dashboard.read"
  | "properties.read"
  | "properties.create"
  | "properties.update"
  | "properties.delete"
  | "properties.publish"
  | "leads.read"
  | "leads.update"
  | "settings.read"
  | "settings.update"
  | "users.manage"
  | "uploads.create"
  | "uploads.delete"
  | "audit.read";

export const PERMISSIONS_BY_ROLE: Record<Role, Permission[]> = {
  super_admin: [
    "dashboard.read",
    "properties.read",
    "properties.create",
    "properties.update",
    "properties.delete",
    "properties.publish",
    "leads.read",
    "leads.update",
    "settings.read",
    "settings.update",
    "users.manage",
    "uploads.create",
    "uploads.delete",
    "audit.read",
  ],
  admin: [
    "dashboard.read",
    "properties.read",
    "properties.create",
    "properties.update",
    "properties.delete",
    "properties.publish",
    "leads.read",
    "leads.update",
    "settings.read",
    "settings.update",
    "uploads.create",
    "uploads.delete",
  ],
};