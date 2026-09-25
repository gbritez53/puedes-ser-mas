import { createHash } from 'node:crypto';

export const ADMIN_SESSION_COOKIE = 'admin_session';

export function sessionToken(password: string): string {
  return createHash('sha256').update(password).digest('hex');
}
