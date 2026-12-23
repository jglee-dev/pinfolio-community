import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json({ code: 'INVALID_INPUT' }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error || !data.user) {
    return NextResponse.json({ code: 'INVALID_CREDENTIALS' }, { status: 401 });
  }

  // 앱과 공유하는 DB 프로필 조회 예시 (RLS 정책히 auth.udi() 기준으로 열려 있어야 함)
  const { data: profile } = await supabase.from('profiles').select('id, nickname, avatar_url').eq('id', data.user.id).single();

  return NextResponse.json({
    user: {
      id: data.user.id,
      email: data.user.email,
      nickname: profile?.nickname ?? null,
    },
  });
}
