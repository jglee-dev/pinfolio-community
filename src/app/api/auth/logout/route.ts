import { NextResponse } from 'next/server';
import { toLocale } from '@/i18n/util';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { log } from '@/lib/log/logger';

export async function POST(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const locale = toLocale(searchParams.get('locale'));

  const supabase = await createSupabaseServerClient();
  // 기본값(global)은 같은 계정의 앱 세션까지 종료
  const { error } = await supabase.auth.signOut({ scope: 'local' });
  if (error) log('warn', 'auth.sign_out_failed', { 'error.code': error.code }, error);

  return NextResponse.redirect(`${origin}/${locale}`, 303);
}
