'use client';

import Link from 'next/link';
import { useAtomValue } from 'jotai';
import { isGuestAtom } from '@/app/features/guest/guest.state';

// ゲスト体験中であることと、本登録への導線を表示する（ゲストのときだけ）
export function GuestBanner() {
  const isGuest = useAtomValue(isGuestAtom);
  if (!isGuest) return null;

  return (
    <div className="border-b border-lumi-border/30 bg-lumi-primary/10 px-4 py-2 sm:px-6">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
        <p className="text-lumi-fg">
          ゲストとして体験中です。
          <span className="text-lumi-muted">データは7日後に削除されます</span>
        </p>
        <Link
          href="/register"
          className="font-semibold text-lumi-primary underline-offset-2 hover:underline"
        >
          アカウント登録
        </Link>
      </div>
    </div>
  );
}
