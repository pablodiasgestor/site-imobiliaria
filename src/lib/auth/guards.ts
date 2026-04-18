import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/constants/routes";
import { ForbiddenError, UnauthorizedError } from "@/lib/errors/app-error";
import { getServerAuthContext } from "./session";
import { hasPermission } from "@/lib/permissions/check";
import type { Permission } from "@/lib/permissions/matrix";

export async function requireAuthenticatedUser() {
  const auth = await getServerAuthContext();

  if (!auth.isAuthenticated) {
    throw new UnauthorizedError();
  }

  return auth;
}

export async function requirePermission(permission: Permission) {
  const auth = await requireAuthenticatedUser();

  if (!auth.profile?.role) {
    throw new ForbiddenError();
  }

  if (!hasPermission(auth.profile.role, permission)) {
    throw new ForbiddenError();
  }

  return auth;
}

export async function protectAdminPage(permission?: Permission) {
  const auth = await getServerAuthContext();

  if (!auth.isAuthenticated) {
    redirect(ROUTES.adminLogin);
  }

  if (permission && (!auth.profile?.role || !hasPermission(auth.profile.role, permission))) {
    redirect(ROUTES.adminRoot);
  }

  return auth;
}