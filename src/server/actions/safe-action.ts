"use server";
              message: "Não autenticado",
              code: "UNAUTHORIZED",
            },
          };
        }

        if (!hasPermission(auth.profile.role, options.permission)) {
          return {
            ok: false,
            error: {
              message: "Sem permissão",
              code: "FORBIDDEN",
            },
          };
        }
      }

      const data = await handler(parsedInput);
      return { ok: true, data };
    } catch (error) {
      if (error instanceof AppError) {
        return {
          ok: false,
          error: {
            message: error.message,
            code: error.code,
          },
        };
      }

      return {
        ok: false,
        error: {
          message: "Erro interno",
          code: "INTERNAL_ERROR",
        },
      };
    }
  };
}