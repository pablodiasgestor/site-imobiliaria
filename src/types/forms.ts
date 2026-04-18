import type {
  areaTotal: string;
  areaPrivate: string;
  bedrooms: string;
  suites: string;
  bathrooms: string;
  parkingSpaces: string;
  city: string;
  neighborhood: string;
  address: string;
  latitude: string;
  longitude: string;
  locationApproximate: boolean;
  furnishedStatus: FurnishedStatus | "";
  labels: PropertyLabel[];
  featured: boolean;
  published: boolean;
  status: "active" | "inactive" | "draft" | "archived";
  seoTitle: string;
  seoDescription: string;
  videoUrl: string;
  videoType: "youtube" | "vimeo" | "file" | "external" | "";
  tourUrl: string;
  pdfUrl: string;
  features: string[];
}

export interface SiteSettingsFormValues {
  companyName: string;
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  serviceHours: string;
  logoUrl: string;
  faviconUrl: string;
  defaultOgImageUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutText: string;
  finalCtaTitle: string;
  finalCtaDescription: string;
  seoTitle: string;
  seoDescription: string;
  instagram: string;
  facebook: string;
  youtube: string;
  linkedin: string;
}

export interface AdminLoginFormValues {
  email: string;
  password: string;
}