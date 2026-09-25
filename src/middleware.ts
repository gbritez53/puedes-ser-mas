import { defineMiddleware } from 'astro:middleware';

// Protege /admin con HTTP Basic Auth (una sola contraseña compartida, sin cuentas de
// usuario) — el navegador muestra su propio prompt de login nativo.
export const onRequest = defineMiddleware(async (context, next) => {
  if (!context.url.pathname.startsWith('/admin')) {
    return next();
  }

  const password = import.meta.env.ADMIN_PASSWORD;
  if (!password) {
    return new Response('Admin no configurado: falta ADMIN_PASSWORD.', { status: 503 });
  }

  const expected = `Basic ${Buffer.from(`admin:${password}`).toString('base64')}`;
  const authHeader = context.request.headers.get('authorization');

  if (authHeader !== expected) {
    return new Response('Autenticación requerida', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="Admin Puedes Ser Más"' },
    });
  }

  return next();
});
