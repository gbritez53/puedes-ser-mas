import type { APIRoute } from 'astro';
import { waitlistSchema } from '@/lib/validators/waitlist';
import { checkRateLimit } from '@/lib/rate-limit';

export const prerender = false;

// Saves "Muy pronto" sign-ups (name, email, date) to a Google Sheet through an
// Apps Script web app. Setup: docs/google-sheets-waitlist.md
export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!checkRateLimit(clientAddress, 'waitlist')) {
    return Response.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: 'validation_failed', issues: parsed.error.issues },
      { status: 422 },
    );
  }

  // Silent honeypot rejection (return 200 to confuse bots)
  if (parsed.data.honeypot) {
    return Response.json({ ok: true });
  }

  const webhookUrl = import.meta.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = import.meta.env.GOOGLE_SHEETS_WEBHOOK_SECRET;
  if (!webhookUrl || !secret) {
    console.error('[waitlist] Missing GOOGLE_SHEETS_WEBHOOK_URL or GOOGLE_SHEETS_WEBHOOK_SECRET');
    return Response.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }

  try {
    // Apps Script reads the raw body from e.postData.contents; text/plain avoids a CORS preflight.
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ secret, name: parsed.data.name, email: parsed.data.email }),
      signal: AbortSignal.timeout(10_000),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;

    if (!res.ok || !data?.ok) {
      console.error('[waitlist] Sheet webhook failed', res.status, data?.error);
      return Response.json({ ok: false, error: 'sheet_failed' }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error('[waitlist] Sheet webhook error', err);
    return Response.json({ ok: false, error: 'sheet_failed' }, { status: 502 });
  }
};
