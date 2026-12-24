import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { SUPABASE_KEY, SUPABASE_URL } from './const';

export async function refreshSession(request: NextRequest) {
  const applyToResponse: ((response: NextResponse) => void)[] = [];

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet, headers) {
        // 이번 요청의 Server Component도 갱신된 토큰을 읽도록 요청 쿠키에도 반영
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        applyToResponse.push((response) => {
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value));
        });
      },
    },
  });

  await supabase.auth.getClaims();

  return (response: NextResponse) => applyToResponse.forEach((apply) => apply(response));
}
