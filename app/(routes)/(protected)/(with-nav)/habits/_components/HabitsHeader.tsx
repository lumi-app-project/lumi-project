'use client';

import { ArrowLeftToLine } from 'lucide-react';
import Link from 'next/link';
import { RegisterHabitDialog } from './RegisterHabitDialog';

export function HabitsHeader() {
  return (
    <div className="sticky top-0 z-30 grid h-14 w-full grid-cols-3 items-center border-b-2 border-lumi-primary/30 bg-lumi-base/60 backdrop-blur-xl">
      <Link
        href="/dashboard"
        className="m-4 rounded-full p-1 text-lumi-primary/50 transition-colors hover:text-lumi-primary"
      >
        <ArrowLeftToLine />
      </Link>
      <h1 className="text-center text-base font-bold text-lumi-fg">習慣一覧</h1>
      <div className="flex items-center justify-end gap-2">
        <RegisterHabitDialog />
      </div>
    </div>
  );
}
