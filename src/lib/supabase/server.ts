import { cookies } from 'next/headers';
import { cache } from 'react';
import { createServerClient } from '@supabase/ssr';
import { isAuthRetryableFetchError } from '@supabase/supabase-js';
import { log } from '@/lib/log/logger';
import { SUPABASE_URL, SUPABASE_KEY } from './const';

export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Component에서 호출된 경우 무시 (Route Handler / Server Action에서는 정상 반영)
        }
      },
    },
  });
}

// 로그인한 회원. 비로그인이면 null. 닉네임 미정 -> nickname은 null
// 한 요청에서 여러번 불러도 조회는 한번만
export const getCurrentMember = cache(async () => {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();
  if (isAuthRetryableFetchError(userError)) log('error', 'auth.user_fetch_failed', {}, userError);
  if (!user) return null;

  const { data: profile, error } = await supabase.from('profiles').select('nickname').eq('id', user.id).maybeSingle();
  if (error) log('error', 'profile.fetch_failed', { 'error.code': error.code, 'error.message': error.message });

  return { id: user.id, nickname: (profile?.nickname ?? null) as string | null };
});
