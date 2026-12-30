'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { HabitGroup } from './HabitGroup';
import { Habit } from '@/app/features/habit/habit.type';

interface HabitCardListProps {
  habits: Habit[] | [];
}

export default function HabitCardList({ habits }: HabitCardListProps) {
  const router = useRouter();

  const morningHabits = habits.filter((h) => h.time_block === 'morning');
  const daytimeHabits = habits.filter((h) => h.time_block === 'daytime');
  const eveningHabits = habits.filter((h) => h.time_block === 'evening');
  const nightHabits = habits.filter((h) => h.time_block === 'night');
  const midnightHabits = habits.filter((h) => h.time_block === 'midnight');

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
      <HabitGroup title="朝方" habits={morningHabits} />
      <HabitGroup title="日中" habits={daytimeHabits} />
      <HabitGroup title="夕方" habits={eveningHabits} />
      <HabitGroup title="夜" habits={nightHabits} />
      <HabitGroup title="深夜" habits={midnightHabits} />

      {/* 空状態 */}
      {habits?.length === 0 && (
        <div className="flex flex-col items-center justify-center space-y-4 py-20 text-center">
          <p className="text-base text-lumi-muted">習慣がまだ登録されていません</p>
          <Button
            onClick={() => router.push('/register-habit')}
            className="min-h-11 cursor-pointer rounded-xl bg-lumi-primary px-6 font-bold text-white transition-all duration-200 hover:bg-lumi-primary-hover"
          >
            <Plus size={18} className="mr-2" aria-hidden="true" />
            最初の習慣を追加する
          </Button>
        </div>
      )}
    </div>
  );
}
