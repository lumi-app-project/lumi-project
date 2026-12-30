'use client';

import { useConsulQuery } from '@/app/features/consultation/consultation.state';
import { ChatRoom } from '@/app/features/consultation/consultation.type';
import { MessageCard } from './Message';

interface Props {
  sessionId: string;
  initialData?: ChatRoom;
}

export function MessageContainer({ sessionId, initialData }: Props) {
  const {
    data: chatRoom,
    isLoading,
    isError,
    refetch,
  } = useConsulQuery(sessionId, { initialData });
  const messages = chatRoom?.messages;

  if (isLoading) {
    return (
      <div className="flex w-full flex-1 items-center justify-center">
        <p className="text-sm text-lumi-muted">読み込み中...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex w-full flex-1 flex-col items-center justify-center gap-2">
        <p className="text-sm text-lumi-muted">エラーが発生しました</p>
        <button onClick={() => refetch()} className="text-sm text-lumi-primary underline">
          再試行
        </button>
      </div>
    );
  }

  if (!messages || messages.length === 0) {
    return (
      <div className="flex w-full flex-1 items-center justify-center">
        <p className="text-sm text-lumi-muted">Lumiに話しかけてみましょう</p>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-4 p-4">
      {messages.map((msg) => (
        <MessageCard key={msg.id} message={msg} />
      ))}
    </div>
  );
}
