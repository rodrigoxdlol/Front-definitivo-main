// src/routes/admin/+layout.ts
import { redirect } from '@sveltejs/kit';
import { env } from '$env/dynamic/public';
import type { LayoutLoad } from './$types';

export const ssr = false;

export const load: LayoutLoad = async ({ fetch }) => {
  const apiUrl = env.PUBLIC_API_URL || 'http://127.0.0.1:8000';

  // Si el backend no responde, mandamos a /login
  let r: Response;
  try {
    r = await fetch(`${apiUrl}/api/auth/me/`, {
      credentials: 'include'
    });
  } catch (e) {
    throw redirect(302, '/login');
  }

  // Si responde pero con error, también a /login
  if (!r.ok) {
    throw redirect(302, '/login');
  }

  const me = await r.json();

  // No autenticado -> /login
  if (!me.authenticated) {
    throw redirect(302, '/login');
  }

  // Autenticado pero sin rol staff -> a inicio
  if (!me.is_staff) {
    throw redirect(302, '/');
  }

  // Todo ok, pasamos los datos al layout
  return { me };
};
