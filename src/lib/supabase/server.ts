import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';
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
export async function getCurrentMember() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile, error } = await supabase.from('profiles').select('nickname').eq('id', user.id).maybeSingle();
  // TODO - logger 설정하여 치환
  if (error) console.error('profiles 조회 실패', error);

  return { id: user.id, nickname: (profile?.nickname ?? null) as string | null };
}
