import { ApiError } from '@/lib/api';

/**
 * Server-side API base. Rewrites in next.config.ts only handle browser requests,
 * so server components must call the backend directly using NEXT_PUBLIC_API_URL.
 *
 * NEXT_PUBLIC_API_URL is expected to look like "http://localhost:5000/api".
 * Routes in this app are written as "/api/portfolios/...", so we strip the
 * trailing "/api" off the base before joining to avoid "/api/api/..." paths.
 */
function getServerOrigin() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
  return apiUrl.replace(/\/$/, '').replace(/\/api$/, '');
}

export async function serverFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const origin = getServerOrigin();
  const normalisedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${origin}${normalisedPath}`;

  const response = await fetch(url, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init?.headers ?? {}),
    },
    cache: init?.cache ?? 'no-store',
  });

  if (!response.ok) {
    let details: unknown;
    try {
      details = await response.json();
    } catch {
      details = await response.text().catch(() => undefined);
    }
    throw new ApiError(`Request failed (${response.status})`, response.status, details);
  }

  return (await response.json()) as T;
}
