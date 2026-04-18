import { NextResponse } from "next/server";
import { createSafeRouteHandler } from "@/server/http/safe-route";
import { parsePublicLeadPayload } from "@/lib/security/public-forms";

export const POST = createSafeRouteHandler(
  async ({ body }) => {
    return NextResponse.json({
      ok: true,
      data: body,
    });
  },
  {
    parseBody: parsePublicLeadPayload,
  },
);