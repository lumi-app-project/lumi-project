import type { NewHabitInput } from '../habit/habit.type';
import type { UpdateProfileInput } from '../profile/profile.type';

// ゲスト用の習慣1件分（key は記録との対応付けに使う一時的なID）
export type GuestSeedHabit = NewHabitInput & {
  key: string;
  createdOn: string; // "YYYY-MM-DD"（JST）
  streak_days: number;
};

// ゲスト用の記録1件分
export type GuestSeedLog = {
  habitKey: string;
  loggedOn: string; // "YYYY-MM-DD"（JST）
};

// ゲスト体験開始時に投入するサンプルデータ一式
export type GuestSeed = {
  profile: UpdateProfileInput;
  habits: GuestSeedHabit[];
  logs: GuestSeedLog[];
};
