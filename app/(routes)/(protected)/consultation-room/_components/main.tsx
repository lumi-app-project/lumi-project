import { ChatRoom } from '@/app/features/consultation/consultation.type';
import { MessageContainer } from './MessagesContainer';

interface Props {
  sessionId: string;
  initialData: ChatRoom;
}

export function Main({ sessionId, initialData }: Props) {
  return (
    <main className="flex w-full flex-1 flex-col items-center overflow-y-auto">
      <MessageContainer sessionId={sessionId} initialData={initialData} />
    </main>
  );
}
