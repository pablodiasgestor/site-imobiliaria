export function sanitizeText(value: string) {
  return value
    .replace(/<script.*?>.*?<\/script>/gi, "")
    .replace(/[<>]/g, "")
    .trim();
}

export function sanitizeEmail(value: string) {
  return value.trim().toLowerCase();
}

export function sanitizePhone(value: string) {
  return value.replace(/\D/g, "");
}

export function sanitizeSlug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}