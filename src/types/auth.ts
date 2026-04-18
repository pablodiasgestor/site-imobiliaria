import type { BaseEntity, Role } from "./common";

export interface AdminProfile extends BaseEntity {
  authUserId: string;
  fullName: string;
  email: string;
  role: Role;
  isActive: boolean;
  lastLoginAt?: string | null;
}

export interface AuthSessionUser {
  id: string;
  email: string;
}

export interface AuthContext {
  user: AuthSessionUser | null;
  profile: AdminProfile | null;
  isAuthenticated: boolean;
}