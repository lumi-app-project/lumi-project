import type { SupabaseClient } from '@supabase/supabase-js';
import type { GuestSeed } from './guest.type';

/*
    ゲスト用サンプルデータの書き込み
    - signInAnonymously() 直後の同じリクエスト内で呼ぶため、
      サインインに使った supabase クライアントと userId を引数で受け取る
      （getAuthUser() は React の cache を使うので、サインイン前の結果を返す可能性がある）
*/

interface IGuestRepository {
  seed: (supabase: SupabaseClient, userId: string, seed: GuestSeed) => Promise<void>;
}

// "YYYY-MM-DD"（JST）をその日の 0:00 JST の ISO 文字列にする
const toJstMidnightIso = (dateStr: string): string =>
  new Date(`${dateStr}T00:00:00+09:00`).toISOString();

export const guestRepository: IGuestRepository = {
  seed: async (supabase, userId, seed) => {
    const { profile } = seed;
    const { error: profileError } = await supabase
      .from('profile')
      .update({
        user_name: profile.userName,
        max_focus_time: profile.maxFocusTime,
        max_focus_time_score: profile.maxFocusTimeScore,
        peak_time_block: profile.peakTimeBlock,
        peak_time_block_score: profile.peakTimeBlockScore,
        type_ranking_score: profile.typeRankingScore,
      })
      .eq('id', userId);

    if (profileError) throw new Error(`guest seed profile: ${profileError.message}`);

    const { data: habits, error: habitError } = await supabase
      .from('habits')
      .insert(
        seed.habits.map((habit) => ({
          user_id: userId,
          title: habit.title,
          time_block: habit.time_block,
          target_days: habit.target_days,
          type: habit.type,
          duration: habit.duration,
          heaviness: habit.heaviness,
          streak_days: habit.streak_days,
          created_at: toJstMidnightIso(habit.createdOn),
        })),
      )
      .select('id, title');

    if (habitError || !habits) throw new Error(`guest seed habits: ${habitError?.message}`);

    // insert の返り値には key が無いので、title で seed の key と対応付ける
    const idByKey = new Map<string, string>();
    for (const habit of seed.habits) {
      const inserted = habits.find((row) => row.title === habit.title);
      if (inserted) idByKey.set(habit.key, inserted.id as string);
    }

    const logs = seed.logs
      .filter((log) => idByKey.has(log.habitKey))
      .map((log) => ({
        user_id: userId,
        habit_id: idByKey.get(log.habitKey)!,
        logged_on: log.loggedOn,
      }));

    if (logs.length === 0) return;

    const { error: logError } = await supabase.from('habit_logs').insert(logs);
    if (logError) throw new Error(`guest seed habit_logs: ${logError.message}`);
  },
};
