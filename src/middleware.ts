import { defineMiddleware } from 'astro:middleware';
import type { APIContext, MiddlewareNext } from 'astro';
import { ADMIN_SESSION_COOKIE, sessionToken } from '@/lib/admin-auth';

// Protege /admin con una página de login propia (cookie de sesión), en vez del
// diálogo nativo de Basic Auth del navegador. /admin/login y /admin/logout quedan
// siempre accesibles para que el flujo de entrar/salir nunca quede trabado.
const PUBLIC_ADMIN_PATHS = ['/admin/login', '/admin/logout'];

// "Muy pronto" mode: the full site stays in the codebase but the public only sees
// the coming-soon page. Set COMING_SOON=false to restore the full site.
const COMING_SOON_PAGE = '/proximamente';
const COMING_SOON_ALLOWED = [
  COMING_SOON_PAGE,
  '/api/waitlist',
  '/politica-de-privacidad',
  '/balance-2026',
];

function isComingSoonMode(): boolean {
  return import.meta.env.COMING_SOON !== 'false';
}

function handleComingSoon(context: APIContext, next: MiddlewareNext) {
  const { pathname } = context.url;

  if (pathname === '/') return next(COMING_SOON_PAGE);
  if (COMING_SOON_ALLOWED.includes(pathname)) return next();
  // Static files (images, fonts, robots.txt) and Astro internals (/_astro, /_image).
  if (pathname.startsWith('/_') || /\.[a-z0-9]+$/i.test(pathname)) return next();
  if (pathname.startsWith('/api/')) {
    return Response.json({ ok: false, error: 'not_found' }, { status: 404 });
  }

  return context.redirect('/', 302);
}

export const onRequest = defineMiddleware(async (context, next) => {
  if (!context.url.pathname.startsWith('/admin')) {
    return isComingSoonMode() ? handleComingSoon(context, next) : next();
  }

  const password = import.meta.env.ADMIN_PASSWORD;
  if (!password) {
    return new Response('Admin no configurado: falta ADMIN_PASSWORD.', { status: 503 });
  }

  const authenticated = context.cookies.get(ADMIN_SESSION_COOKIE)?.value === sessionToken(password);
  const isPublicPath = PUBLIC_ADMIN_PATHS.includes(context.url.pathname);

  if (context.url.pathname === '/admin/login' && authenticated) {
    return context.redirect('/admin');
  }

  if (!isPublicPath && !authenticated) {
    return context.redirect('/admin/login');
  }

  return next();
});
