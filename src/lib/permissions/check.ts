import type { Role } from "@/types/common";
import type { Permission } from "./matrix";
import { PERMISSIONS_BY_ROLE } from "./matrix";

export function hasPermission(role: Role, permission: Permission) {
  return PERMISSIONS_BY_ROLE[role]?.includes(permission) ?? false;
}

export function hasAnyPermission(role: Role, permissions: Permission[]) {
  return permissions.some((permission) => hasPermission(role, permission));
}
