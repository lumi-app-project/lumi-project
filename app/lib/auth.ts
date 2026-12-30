import { cache } from 'react';
import { createClient } from './supabase/server';

export const getAuthUser = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('Unauthorized');

  return user;
});

// 匿名サインイン（ゲスト体験）のユーザーかどうか
export function isGuestUser(user: { is_anonymous?: boolean } | null | undefined): boolean {
  return user?.is_anonymous === true;
}
