'use client';

import Link from 'next/link';
import { House } from 'lucide-react';
import { ChatRoom, Session } from '@/app/features/consultation/consultation.type';
import { useConsulQuery } from '@/app/features/consultation/consultation.state';
import { Sidebar } from './Sidebar';

interface Props {
  sessionId: string;
  initialData: ChatRoom;
  initialSessions: Session[];
}

// 相談室ヘッダー: 左=履歴 / 中央=相談タイトル / 右=ホームへ戻る
export function ConsultationHeader({ sessionId, initialData, initialSessions }: Props) {
  // タイトル編集をすぐ反映するため、サーバーの値ではなく Query のデータを表示する
  const { data: chatRoom } = useConsulQuery(sessionId, { initialData });

  return (
    <header className="sticky top-0 z-20 flex h-16 w-full items-center gap-2 border-b-2 border-lumi-primary bg-lumi-base px-4">
      <Sidebar currentSessionId={sessionId} initialSessions={initialSessions} />
      <h1 className="min-w-0 flex-1 truncate text-center text-lg font-bold text-lumi-primary">
        {chatRoom?.title}
      </h1>
      <Link
        href="/dashboard"
        className="rounded-md p-1.5 text-lumi-muted transition-colors hover:bg-lumi-surface hover:text-lumi-primary"
        aria-label="ホームに戻る"
      >
        <House size={20} />
      </Link>
    </header>
  );
}
