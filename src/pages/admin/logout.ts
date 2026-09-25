import type { APIRoute } from 'astro';
import { ADMIN_SESSION_COOKIE } from '@/lib/admin-auth';

export const prerender = false;

export const GET: APIRoute = ({ cookies, redirect }) => {
  cookies.delete(ADMIN_SESSION_COOKIE, { path: '/' });
  return redirect('/admin/login');
};
