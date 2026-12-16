import { z } from 'zod';

export const waitlistSchema = z.object({
  name: z.string().trim().min(2, 'Ingresá tu nombre').max(120),
  email: z.string().trim().toLowerCase().email('Ingresá un mail válido').max(254),
  // Must be empty — filled = bot. Not rejected here so the API can answer 200 silently.
  honeypot: z.string().max(200).optional(),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
