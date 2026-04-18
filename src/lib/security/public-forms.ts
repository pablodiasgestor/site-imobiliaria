import { sanitizeEmail, sanitizePhone, sanitizeText } from "./sanitize";
  phone: string;
  message?: string;
  sourceUrl?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  hpField?: string;
}

export function parsePublicLeadPayload(input: unknown): PublicLeadPayload {
  if (!input || typeof input !== "object") {
    throw new ValidationError();
  }

  const body = input as Record<string, unknown>;

  const name = sanitizeText(String(body.name ?? ""));
  const email = body.email ? sanitizeEmail(String(body.email)) : undefined;
  const phone = sanitizePhone(String(body.phone ?? ""));
  const message = body.message ? sanitizeText(String(body.message)) : undefined;
  const sourceUrl = body.sourceUrl ? String(body.sourceUrl).trim() : undefined;
  const utmSource = body.utmSource ? sanitizeText(String(body.utmSource)) : undefined;
  const utmMedium = body.utmMedium ? sanitizeText(String(body.utmMedium)) : undefined;
  const utmCampaign = body.utmCampaign ? sanitizeText(String(body.utmCampaign)) : undefined;
  const hpField = body.hpField ? String(body.hpField) : "";

  if (hpField) {
    throw new ValidationError("Envio inválido");
  }

  if (!name || name.length < 2) {
    throw new ValidationError("Nome inválido");
  }

  if (!phone || phone.length < 10) {
    throw new ValidationError("Telefone inválido");
  }

  if (message && message.length > 2000) {
    throw new ValidationError("Mensagem maior que o permitido");
  }

  return {
    name,
    email,
    phone,
    message,
    sourceUrl,
    utmSource,
    utmMedium,
    utmCampaign,
    hpField,
  };
}
