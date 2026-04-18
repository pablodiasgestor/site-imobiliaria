import { NextResponse } from "next/server";
  parseBody?: (body: unknown) => TBody;
}

export function createSafeRouteHandler<TBody = unknown>(
  handler: (context: { body: TBody; auth: Awaited<ReturnType<typeof getServerAuthContext>> }) => Promise<Response>,
  options?: SafeRouteOptions<TBody>,
) {
  return async function safeRouteHandler(request: Request) {
    try {
      const auth = await getServerAuthContext();

      if (options?.permission) {
        if (!auth.isAuthenticated || !auth.profile?.role) {
          throw new UnauthorizedError();
        }

        if (!hasPermission(auth.profile.role, options.permission)) {
          throw new ForbiddenError();
        }
      }

      const rawBody = request.method !== "GET" ? await request.json().catch(() => undefined) : undefined;
      const body = options?.parseBody ? options.parseBody(rawBody) : (rawBody as TBody);

      return await handler({ body, auth });
    } catch (error) {
      if (error instanceof AppError) {
        return NextResponse.json(
          {
            ok: false,
            error: {
              message: error.message,
              code: error.code,
            },
          },
          { status: error.statusCode },
        );
      }

      return NextResponse.json(
        {
          ok: false,
          error: {
            message: "Erro interno",
            code: "INTERNAL_ERROR",
          },
        },
        { status: 500 },
      );
    }
  };
}
