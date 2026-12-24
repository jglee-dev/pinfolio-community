import { NextResponse } from 'next/server';
import { toLocale } from '@/i18n/util';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const locale = toLocale(searchParams.get('locale'));
  const code = searchParams.get('code');

  if (code) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}/${locale}`);
  }

  // 사용자가 Google 화면에서 취소한 경우도 여기로 진입
  return NextResponse.redirect(`${origin}/${locale}/login?error=1`);
}
