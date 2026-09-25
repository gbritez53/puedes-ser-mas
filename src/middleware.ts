import { defineMiddleware } from 'astro:middleware';
import { ADMIN_SESSION_COOKIE, sessionToken } from '@/lib/admin-auth';

// Protege /admin con una página de login propia (cookie de sesión), en vez del
// diálogo nativo de Basic Auth del navegador. /admin/login y /admin/logout quedan
// siempre accesibles para que el flujo de entrar/salir nunca quede trabado.
const PUBLIC_ADMIN_PATHS = ['/admin/login', '/admin/logout'];

export const onRequest = defineMiddleware(async (context, next) => {
  if (!context.url.pathname.startsWith('/admin')) {
    return next();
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
