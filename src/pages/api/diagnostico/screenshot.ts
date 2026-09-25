import type { APIRoute } from 'astro';
import { put } from '@vercel/blob';
import { eq } from 'drizzle-orm';
import { db } from '@/db/client';
import { diagnosticos } from '@/db/schema';
import { checkRateLimit } from '@/lib/rate-limit';

export const prerender = false;

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB, de sobra para un PNG del card de resultado

// POST: se llama al entrar al step 'result', subiendo la captura del card de resultado
// a Vercel Blob y guardando la URL pública en la fila ya creada por POST/PATCH /api/diagnostico.
export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!checkRateLimit(clientAddress, 'diagnostico')) {
    return Response.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }

  const form = await request.formData().catch(() => null);
  if (!form) {
    return Response.json({ ok: false, error: 'validation_failed' }, { status: 422 });
  }

  const id = parseInt(String(form.get('id') ?? ''), 10);
  const image = form.get('image');

  if (
    !Number.isFinite(id) ||
    id <= 0 ||
    !(image instanceof File) ||
    image.type !== 'image/png' ||
    image.size > MAX_IMAGE_BYTES
  ) {
    return Response.json({ ok: false, error: 'validation_failed' }, { status: 422 });
  }

  try {
    const blob = await put(`diagnostico/${id}-${Date.now()}.png`, image, {
      access: 'public',
      contentType: 'image/png',
      // @vercel/blob lee `process.env` internamente, que en dev (Astro/Vite) no se puentea
      // automáticamente desde .env.local para paquetes de terceros. Pasamos el token explícito
      // desde `import.meta.env`, que sí carga siempre — funciona igual en dev y en producción.
      token: import.meta.env.BLOB_READ_WRITE_TOKEN,
    });

    const [row] = await db
      .update(diagnosticos)
      .set({ screenshotUrl: blob.url })
      .where(eq(diagnosticos.id, id))
      .returning({ id: diagnosticos.id });

    if (!row) {
      return Response.json({ ok: false, error: 'not_found' }, { status: 404 });
    }

    return Response.json({ ok: true, url: blob.url }, { status: 200 });
  } catch (err) {
    console.error('[diagnostico/screenshot] upload failed', err);
    return Response.json({ ok: false, error: 'internal' }, { status: 500 });
  }
};
