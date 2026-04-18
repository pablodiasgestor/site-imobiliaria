import type { AuthContext } from "@/types/auth";
import { cookies } from "next/headers";

function hasProbableSessionCookie(cookieStore: Awaited<ReturnType<typeof cookies>>) {
  const allCookies = cookieStore.getAll();

  return allCookies.some((cookie) => {
    const name = cookie.name;
    return name === "admin_session" || (name.startsWith("sb-") && name.includes("auth-token"));
  });
}

export async function getServerAuthContext(): Promise<AuthContext> {
  const cookieStore = await cookies();
  const hasSession = hasProbableSessionCookie(cookieStore);

  // Estrutural por enquanto.
  // No bloco de auth real, isso será substituído pela leitura real da sessão do Supabase
  // e busca do profile/role no banco.
  if (!hasSession) {
    return {
      user: null,
      profile: null,
      isAuthenticated: false,
    };
  }

  return {
    user: null,
    profile: null,
    isAuthenticated: true,
  };
}
