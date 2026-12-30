import { describe, it, expect } from 'vitest';
import { buildGuestSeed, GUEST_SEED_DAYS } from './guest.seed';

describe('buildGuestSeed', () => {
  const seed = buildGuestSeed('2026-01-15');

  it('習慣が4件作られる', () => {
    expect(seed.habits).toHaveLength(4);
  });

  it('記録はすべて前日から14日前までの範囲に入り、当日を含まない', () => {
    expect(seed.logs.length).toBeGreaterThan(0);
    for (const log of seed.logs) {
      expect(log.loggedOn >= '2026-01-01').toBe(true);
      expect(log.loggedOn <= '2026-01-14').toBe(true);
    }
    expect(seed.logs.some((log) => log.loggedOn === '2026-01-15')).toBe(false);
  });

  it('同じ習慣・同じ日の記録が重複しない', () => {
    const keys = seed.logs.map((log) => `${log.habitKey}:${log.loggedOn}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('記録の habitKey はすべて習慣の key に対応している', () => {
    const habitKeys = new Set(seed.habits.map((h) => h.key));
    expect(seed.logs.every((log) => habitKeys.has(log.habitKey))).toBe(true);
  });

  it('習慣の作成日は14日前で、heaviness は1〜5の範囲', () => {
    for (const habit of seed.habits) {
      expect(habit.createdOn).toBe('2026-01-01');
      expect(habit.heaviness).toBeGreaterThanOrEqual(1);
      expect(habit.heaviness).toBeLessThanOrEqual(5);
    }
  });

  it('達成率の高い習慣ほど記録が多い', () => {
    const counts = seed.habits.map((h) => seed.logs.filter((log) => log.habitKey === h.key).length);
    expect(counts[0]).toBeLessThanOrEqual(GUEST_SEED_DAYS);
    for (let i = 1; i < counts.length; i++) {
      expect(counts[i]).toBeLessThan(counts[i - 1]);
    }
  });

  it('streak_days は前日からの連続記録日数になる', () => {
    const stretch = seed.habits.find((h) => h.key === 'stretch')!;
    const stretchDays = new Set(
      seed.logs.filter((log) => log.habitKey === 'stretch').map((log) => log.loggedOn),
    );
    let expected = 0;
    for (let d = 14; d >= 1 && stretchDays.has(`2026-01-${String(d).padStart(2, '0')}`); d--) {
      expected++;
    }
    expect(stretch.streak_days).toBe(expected);
    expect(stretch.streak_days).toBeGreaterThan(0);
  });

  it('同じ日付なら毎回同じ結果になる', () => {
    expect(buildGuestSeed('2026-01-15')).toEqual(seed);
  });
});
