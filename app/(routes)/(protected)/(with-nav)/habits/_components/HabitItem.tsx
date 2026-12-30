'use client';

import type { Habit } from '@/app/features/habit/habit.type';
import { useHabits } from '@/app/features/habit/habit.state';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Circle, CheckCircle2, Pencil, Trash2, Flame } from 'lucide-react';
import { HabitTypeTag } from './HabitTypeTag';
import { useRouter } from 'next/navigation';

const getDurationColorClass = (duration: string | undefined): string => {
  const d = Number(duration);
  if (!duration || isNaN(d))
    return 'border border-lumi-primary bg-lumi-primary/15 text-lumi-primary';
  if (d <= 30) return 'border border-green-400 bg-green-400/15 text-green-400';
  if (d <= 60) return 'border border-yellow-400 bg-yellow-400/15 text-yellow-400';
  if (d <= 90) return 'border border-orange-400 bg-orange-400/15 text-orange-400';
  return 'border border-red-400 bg-red-400/15 text-red-400';
};

export function HabitItem({ habit }: { habit: Habit }) {
  const { deleteHabit, checkHabit } = useHabits();
  const router = useRouter();

  const createdAtDate = habit.created_at ? new Date(habit.created_at) : new Date();
  const elapsedDays = Math.floor(
    (new Date().getTime() - createdAtDate.getTime()) / (1000 * 60 * 60 * 24),
  );

  return (
    <Card
      className={`group relative w-full transition-all duration-300 ${
        habit.is_checked ? 'bg-lumi-surface/20 opacity-70' : 'bg-lumi-surface/40'
      } rounded-2xl border border-lumi-border backdrop-blur-sm hover:border-lumi-primary/50`}
    >
      <CardContent className="p-3 sm:p-5">
        {/* ── 上段: チェック + タイトル + アクションボタン ── */}
        <div className="flex items-center gap-3">
          {/* チェックボタン */}
          <button
            onClick={() => checkHabit(habit.id)}
            className="relative flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-lumi-primary"
            aria-pressed={habit.is_checked}
          >
            {habit.is_checked ? (
              <CheckCircle2 size={28} className="text-lumi-primary" aria-hidden="true" />
            ) : (
              <Circle size={28} className="text-lumi-border" aria-hidden="true" />
            )}
          </button>

          {/* タイトル + タグ */}
          <div className="min-w-0 flex-1 space-y-1">
            <p
              className={`text-sm leading-tight font-bold transition-colors sm:text-base ${
                habit.is_checked
                  ? 'text-lumi-muted line-through'
                  : 'text-lumi-fg group-hover:text-lumi-primary-hover'
              }`}
            >
              {habit.title}
            </p>

            {/* メタ情報: タイプタグ + ストリーク */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <HabitTypeTag type={habit.type} />
              {Number(habit.streak_days) > 0 && (
                <span className="flex items-center gap-0.5 text-xs font-bold text-orange-400">
                  <Flame size={12} aria-hidden="true" />
                  {habit.streak_days}日継続
                </span>
              )}
            </div>
          </div>

          {/* アクションボタン群 */}
          <div className="flex shrink-0 items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              className="min-h-11 min-w-11 cursor-pointer rounded-xl text-lumi-primary hover:bg-lumi-primary/10 hover:text-lumi-primary-hover"
              onClick={() => router.push(`/register-habit?habitId=${habit.id}`)}
              aria-label={`${habit.title}を編集`}
            >
              <Pencil size={15} aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="min-h-11 min-w-11 cursor-pointer rounded-xl hover:bg-red-400/10"
              onClick={() => deleteHabit(habit.id)}
              aria-label={`${habit.title}を削除`}
            >
              <Trash2 size={15} className="text-red-400" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* ── 下段: 所要時間 + 進捗バッジ ── */}
        <div className="mt-2.5 flex flex-wrap items-center gap-2 pl-13">
          {/* 所要時間バッジ */}
          <span
            className={`text-xs font-semibold tracking-wide ${getDurationColorClass(habit.duration)} rounded-full px-2.5 py-1`}
            aria-label={`所要時間 ${habit.duration} 分`}
          >
            {habit.duration} min
          </span>

          {/* 経過日数バッジ */}
          <span
            className="rounded-full bg-lumi-primary px-2.5 py-1 text-xs font-semibold text-white tabular-nums"
            aria-label={`経過 ${elapsedDays} 日 / 目標 ${habit.target_days} 日`}
          >
            {elapsedDays}/{habit.target_days}日
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
