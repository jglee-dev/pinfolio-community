import { NextResponse } from 'next/server';
import { toLocale } from '@/i18n/util';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const locale = toLocale(searchParams.get('locale'));

  const supabase = await createSupabaseServerClient();
  // 기본값(global)은 같은 계쩡의 앱 세션까지 종료
  await supabase.auth.signOut({ scope: 'local' });

  return NextResponse.redirect(`${origin}/${locale}`, 303);
}
