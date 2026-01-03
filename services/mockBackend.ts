import { CreatePasteRequest, PasteResponse, ViewPasteResponse } from '../types';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? '';

const getTestHeaders = () => {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const testTime = localStorage.getItem('x-test-now-ms');
  if (testTime) headers['x-test-now-ms'] = testTime;
  return headers;
};

const toApiUrl = (path: string) => `${API_BASE}${path}`;

export const createPaste = async (data: CreatePasteRequest): Promise<PasteResponse> => {
  const payload = {
    content: data.content,
    ttl_seconds: data.ttlSeconds,
    max_views: data.maxViews,
    title: data.title,
    language: data.language,
    password: data.password,
  };

  const res = await fetch(toApiUrl('/api/pastes'), {
    method: 'POST',
    headers: getTestHeaders(),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    let message = 'Failed to create paste';
    try {
      const json = await res.json();
      if (json?.error) message = json.error;
    } catch {}
    throw new Error(message);
  }

  const json = await res.json();
  return {
    id: json.id,
    url: json.url ?? `${window.location.origin}/p/${json.id}`,
    expireAt: json.expireAt ?? json.expire_at ?? null,
  };
};

export const getPaste = async (id: string, password?: string): Promise<ViewPasteResponse> => {
  const params = password ? `?password=${encodeURIComponent(password)}` : '';
  const res = await fetch(toApiUrl(`/api/pastes/${id}${params}`), {
    method: 'GET',
    headers: getTestHeaders(),
  });

  if (res.status === 403) {
    const json = await res.json();
    if (json?.requires_password) {
      const err: any = new Error('Password required');
      err.requiresPassword = true;
      throw err;
    }
  }

  if (!res.ok) {
    throw new Error('Paste not found or expired');
  }

  const json = await res.json();
  return {
    content: json.content,
    remainingViews: json.remaining_views,
    expiresAt: json.expires_at,
    createdAt: json.created_at,
    title: json.title,
    language: json.language,
    isPasswordProtected: json.is_password_protected,
  };
};

export const checkHealth = async (): Promise<boolean> => {
  try {
    const res = await fetch(toApiUrl('/api/healthz'));
    return res.ok;
  } catch {
    return false;
  }
};
