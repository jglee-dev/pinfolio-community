import type { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from '@/i18n/routing';
import { refreshSession } from '@/lib/supabase/proxy';

const handleI18nRouting = createMiddleware(routing);

export default async function proxy(request: NextRequest) {
  // 순서 중요 - 세션 갱신이 요청 쿠키를 바꾼 뒤에 i18n 응답 생성하여 return
  const applySession = await refreshSession(request);
  const response = handleI18nRouting(request);
  applySession(response);
  return response;
}

export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};
