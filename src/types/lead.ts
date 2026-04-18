import type { BaseEntity, UUID } from "./common";
  utm: LeadUTM;
  status: LeadStatus;
  notes?: string | null;
}

export interface LeadFormInput {
  propertyId?: UUID;
  name: string;
  email?: string;
  phone: string;
  message?: string;
  sourceUrl?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
}

export interface ContactFormInput {
  name: string;
  email?: string;
  phone: string;
  message: string;
  sourceUrl?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
}

export interface LeadListItem {
  id: UUID;
  name: string;
  phone: string;
  email?: string | null;
  status: LeadStatus;
  origin: LeadOrigin;
  propertyTitle?: string | null;
  createdAt: string;
}
