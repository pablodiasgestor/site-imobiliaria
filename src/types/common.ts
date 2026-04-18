export type UUID = string;
export type ISODateString = string;

export type Role = "super_admin" | "admin";

export type EntityStatus = "active" | "inactive" | "draft" | "archived";

export type PublishStatus = "published" | "unpublished";

export type SortDirection = "asc" | "desc";

export interface BaseEntity {
  id: UUID;
  createdAt: ISODateString;
  updatedAt?: ISODateString;
}

export interface SeoFields {
  seoTitle?: string | null;
  seoDescription?: string | null;
  socialImageUrl?: string | null;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface SelectOption<T extends string = string> {
  label: string;
  value: T;
}