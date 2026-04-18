"use server";

import { createSafeAction } from "@/server/actions/safe-action";
import { ValidationError } from "@/lib/errors/app-error";
import { registerAuditLog } from "@/server/audit/log";

interface UpdatePropertyStatusInput {
  propertyId: string;
  published: boolean;
}

function parseUpdatePropertyStatusInput(input: UpdatePropertyStatusInput): UpdatePropertyStatusInput {
  if (!input.propertyId) {
    throw new ValidationError("Imóvel inválido");
  }

  return input;
}

export const updatePropertyStatusAction = createSafeAction(
  async (input: UpdatePropertyStatusInput) => {
    await registerAuditLog({
      action: input.published ? "publish" : "unpublish",
      entityType: "property",
      entityId: input.propertyId,
      actorUserId: null,
      metadata: {
        published: input.published,
      },
    });

    return {
      propertyId: input.propertyId,
      published: input.published,
    };
  },
  {
    permission: "properties.publish",
    parse: parseUpdatePropertyStatusInput,
  },
);