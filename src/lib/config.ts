/**
 * Arquitectura de dominios de Legamio (dos dominios, a propósito):
 *
 * - `SITE_URL`  → Landing pública (ESTE proyecto). Es la que se indexa en
 *                 buscadores y la URL canónica para SEO / Open Graph.
 * - `APP_URL`   → Producto (Litiga) donde el cliente inicia sesión. Es una
 *                 app aparte; todos los botones de entrar o empezar llevan a
 *                 su página de inicio, en la misma pestaña.
 *
 * No es una inconsistencia: la landing y el producto viven en dominios
 * distintos. Centralizamos los enlaces aquí para no esparcir URLs por el
 * código y poder cambiarlas en un solo lugar.
 */
export const SITE_URL = 'https://legamio.com';
export const APP_URL = 'https://legamio.com.co';

/** Correo de ventas para el plan Empresarial. Cambiar aquí en un solo lugar. */
export const SALES_EMAIL = 'ventas@legamio.com';

/** Página de entrada al producto. */
export const APP_ENTRY_URL = `${APP_URL}/`;

export const AUTH_LINKS = {
  login: APP_ENTRY_URL,
  register: APP_ENTRY_URL,
} as const;

export type AuthTarget = keyof typeof AUTH_LINKS;

/** Lleva al producto (sale de esta SPA hacia legamio.com.co). */
export function goToApp(target: AuthTarget): void {
  window.location.href = AUTH_LINKS[target];
}

/** Abre el correo de ventas con un asunto prellenado. */
export function contactSales(subject = 'Plan Empresarial — Legamio'): void {
  window.location.href = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
