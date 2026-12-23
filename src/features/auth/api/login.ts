import type { LoginPayload, LoginResponse } from '../types';

export async function loginWithEmail(payload: LoginPayload): Promise<LoginResponse> {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.code ?? 'INVALID_CREDENTIAL');
  }

  return response.json();
}
