'use server';

import { toLocale } from '@/i18n/util';
import { log } from '@/lib/log/logger';
import { createSupabaseServerClient, getCurrentMember } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export type NicknameState = {
  status: 'idle' | 'saved' | 'invalid' | 'taken' | 'failed';
  nickname: string;
};

// DB 제약과 같은 규칙 : 앞뒤 공백 제거 후 1~30자, 제어문자 금지
const isValidNickname = (value: string) => {
  const length = [...value].length;
  return length >= 1 && length <= 30 && !/\p{Cc}/u.test(value);
};

export async function updateNickname(prev: NicknameState, formData: FormData): Promise<NicknameState> {
  const locale = toLocale(String(formData.get('locale')));
  const nickname = String(formData.get('nickname') ?? '').trim();
  if (!isValidNickname(nickname)) return { status: 'invalid', nickname };

  const member = await getCurrentMember();
  if (!member) redirect(`/${locale}/login`);

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from('profiles').update({ nickname }).eq('id', member.id).select('id').single();
  if (error?.code === '23505') return { status: 'taken', nickname };
  if (error?.code === '23514') return { status: 'invalid', nickname };
  if (error) {
    log('error', 'profile.nickname_update_failed', { 'error.code': error.code, 'error.message': error.message });
    return { status: 'failed', nickname };
  }

  // 헤더의 닉네임까지 새로 그림
  revalidatePath('/', 'layout');
  // 가입 직후 첫 설정이면 홈으로, 이후 수정이면 화면에 남아 저장 결과를 보여줌
  if (!member.nickname) redirect(`/${locale}`);
  return { status: 'saved', nickname };
}
