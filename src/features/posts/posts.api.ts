import { cache } from 'react';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Post } from './posts.types';

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

// 볼 수 없는 글은 이유와 관계없이 null. 조회 자체가 실패하면 throw
export const getPost = cache(async (id: string): Promise<Post | null> => {
  if (!UUID.test(id)) return null;

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.rpc('get_public_post', { p_post_id: id });
  if (error) throw new Error(`get_public_post failed: ${error.code}`, { cause: error });

  return data as Post | null;
});
