import type { BaseEntity, SeoFields } from "./common";

export interface SocialLinks {
  instagram?: string | null;
  facebook?: string | null;
  youtube?: string | null;
  linkedin?: string | null;
}

export interface SiteBranding {
  companyName: string;
  logoUrl?: string | null;
  faviconUrl?: string | null;
  defaultOgImageUrl?: string | null;
}

export interface SiteContacts {
  whatsapp: string;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  serviceHours?: string | null;
}

export interface HomeContent {
  heroTitle: string;
  heroSubtitle?: string | null;
  aboutText?: string | null;
  finalCtaTitle?: string | null;
  finalCtaDescription?: string | null;
}

export interface SiteSettings extends BaseEntity, SeoFields {
  branding: SiteBranding;
  contacts: SiteContacts;
  socialLinks: SocialLinks;
  home: HomeContent;
}
