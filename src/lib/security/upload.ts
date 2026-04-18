import { ValidationError } from "@/lib/errors/app-error";

export const IMAGE_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "webp"] as const;

export interface UploadValidationOptions {
  maxSizeInBytes: number;
  allowedMimeTypes?: readonly string[];
  allowedExtensions?: readonly string[];
}

export function getFileExtension(fileName: string) {
  const extension = fileName.split(".").pop()?.toLowerCase();
  return extension ?? "";
}

export function assertValidUpload(
  file: File,
  options: UploadValidationOptions = {
    maxSizeInBytes: 8 * 1024 * 1024,
    allowedMimeTypes: IMAGE_MIME_TYPES,
    allowedExtensions: IMAGE_EXTENSIONS,
  },
) {
  const extension = getFileExtension(file.name);

  if (!options.allowedMimeTypes?.includes(file.type)) {
    throw new ValidationError("Tipo de arquivo não permitido");
  }

  if (!options.allowedExtensions?.includes(extension)) {
    throw new ValidationError("Extensão de arquivo não permitida");
  }

  if (file.size > options.maxSizeInBytes) {
    throw new ValidationError("Arquivo maior que o limite permitido");
  }
}

export function buildPropertyImagePath(params: {
  propertyId: string;
  kind: "cover" | "gallery" | "floorplan";
  fileName: string;
}) {
  const safeFileName = crypto.randomUUID();
  const extension = getFileExtension(params.fileName) || "webp";
  return `properties/${params.propertyId}/${params.kind}/${safeFileName}.${extension}`;
}