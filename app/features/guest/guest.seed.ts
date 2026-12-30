import { addDaysStr, calcCurrentStreak } from '../habitLog/habitLog.logic';
import type { GuestSeed, GuestSeedHabit, GuestSeedLog } from './guest.type';

// 過去何日分の記録を入れるか（当日分は入れない）
export const GUEST_SEED_DAYS = 14;

type HabitTemplate = Omit<GuestSeedHabit, 'createdOn' | 'streak_days'> & {
  achievementRate: number; // 0〜100（%）
};

const HABIT_TEMPLATES: HabitTemplate[] = [
  {
    key: 'stretch',
    title: '朝のストレッチ',
    type: 'exercise',
    time_block: 'morning',
    target_days: '30',
    duration: '30',
    heaviness: 1,
    achievementRate: 90,
  },
  {
    key: 'vocabulary',
    title: '英単語20個',
    type: 'study',
    time_block: 'night',
    target_days: '30',
    duration: '30',
    heaviness: 3,
    achievementRate: 70,
  },
  {
    key: 'vegetable',
    title: '野菜を食べる',
    type: 'meal',
    time_block: 'daytime',
    target_days: '30',
    duration: '30',
    heaviness: 2,
    achievementRate: 50,
  },
  {
    key: 'sleep',
    title: '24時までに寝る',
    type: 'sleeping',
    time_block: 'midnight',
    target_days: '30',
    duration: '30',
    heaviness: 4,
    achievementRate: 30,
  },
];

// 日付インデックスから決まった順に「やった日」を散らす（乱数を使わずテストで固定にする）
// (i * 7) % 10 は 0〜9 を偏りなく巡るので、rate% の日だけ記録が付く
const isLoggedDay = (dayIndex: number, achievementRate: number): boolean =>
  (dayIndex * 7) % 10 < achievementRate / 10;

/**
 * ゲスト体験用のサンプルデータを作る純関数
 * @param today 当日の日付 "YYYY-MM-DD"（JST）
 */
export function buildGuestSeed(today: string): GuestSeed {
  const yesterday = addDaysStr(today, -1);
  const createdOn = addDaysStr(today, -GUEST_SEED_DAYS);

  const logs: GuestSeedLog[] = [];
  const habits: GuestSeedHabit[] = HABIT_TEMPLATES.map(({ achievementRate, ...habit }) => {
    const loggedOnSet = new Set<string>();

    // dayIndex 0 = 前日、GUEST_SEED_DAYS - 1 = 14日前
    for (let dayIndex = 0; dayIndex < GUEST_SEED_DAYS; dayIndex++) {
      if (!isLoggedDay(dayIndex, achievementRate)) continue;
      const loggedOn = addDaysStr(yesterday, -dayIndex);
      loggedOnSet.add(loggedOn);
      logs.push({ habitKey: habit.key, loggedOn });
    }

    return {
      ...habit,
      createdOn,
      // 当日はまだ未チェックなので、前日までの連続日数を入れておく
      streak_days: calcCurrentStreak(loggedOnSet, yesterday),
    };
  });

  return {
    profile: {
      userName: 'ゲスト',
      maxFocusTime: '30',
      maxFocusTimeScore: 1,
      peakTimeBlock: 'morning',
      peakTimeBlockScore: 1,
      typeRankingScore: { exercise: 5, study: 4, meal: 3, sleeping: 2, others: 1 },
    },
    habits,
    logs,
  };
}
