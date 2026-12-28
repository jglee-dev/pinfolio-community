import { NextResponse } from 'next/server';
import { toLocale } from '@/i18n/util';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { log } from '@/lib/log/logger';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const locale = toLocale(searchParams.get('locale'));

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${origin}/api/auth/callback?locale=${locale}`,
      queryParams: { prompt: 'select_account' },
    },
  });

  if (error) log('error', 'auth.start_failed', { 'error.code': error.code }, error);

  return NextResponse.redirect(error ? `${origin}/${locale}/login?error=1` : data.url);
}
