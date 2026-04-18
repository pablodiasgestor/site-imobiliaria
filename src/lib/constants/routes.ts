export const ROUTES = {
  home: "/",
  properties: "/imoveis",
  contact: "/contato",
  about: "/sobre",
  neighborhoods: "/bairros",

  adminLogin: "/admin/login",
  adminRoot: "/admin",
  adminProperties: "/admin/imoveis",
  adminLeads: "/admin/leads",
  adminSettings: "/admin/configuracoes",
} as const;

export function isAdminRoute(pathname: string) {
  return pathname.startsWith("/admin");
}

export function isAdminLoginRoute(pathname: string) {
  return pathname === ROUTES.adminLogin;
}

export function isProtectedAdminRoute(pathname: string) {
  return isAdminRoute(pathname) && !isAdminLoginRoute(pathname);
}