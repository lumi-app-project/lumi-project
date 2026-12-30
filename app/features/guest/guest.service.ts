import type { SupabaseClient, User } from '@supabase/supabase-js';
import { isGuestUser } from '@/app/lib/auth';
import { getJstDateStr } from '@/app/utils/getJstDateStr';
import { guestRepository } from './guest.repository';
import { buildGuestSeed } from './guest.seed';

export const guestService = {
  // ゲストのアカウントにサンプルデータを入れる（本登録ユーザーには絶対に入れない）
  seed: async (supabase: SupabaseClient, user: User): Promise<void> => {
    if (!isGuestUser(user)) throw new Error('seed is guest only');
    await guestRepository.seed(supabase, user.id, buildGuestSeed(getJstDateStr()));
  },
};
