import { NextResponse } from 'next/server';
import { toLocale } from '@/i18n/util';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { log } from '@/lib/log/logger';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const locale = toLocale(searchParams.get('locale'));
  const code = searchParams.get('code');

  if (code) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      log('info', 'auth.signed_in');
      return NextResponse.redirect(`${origin}/${locale}`);
    }
    log('error', 'auth.callback_failed', { 'error.code': error.code }, error);
  } else {
    log('info', 'auth.cancelled', { 'auth.error': searchParams.get('error') ?? undefined });
  }

  // 사용자가 Google 화면에서 취소한 경우도 여기로 진입
  return NextResponse.redirect(`${origin}/${locale}/login?error=1`);
}
