import { consultationService } from '@/app/features/consultation/consultation.service';
import { Main } from '../_components/main';
import { Footer } from '../_components/Footer';
import { ConsultationHeader } from '../_components/ConsultationHeader';
import { DiscardEmptySessionOnLeave } from '../_components/DiscardEmptySessionOnLeave';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ConsultationRoomPage({ params }: Props) {
  const { id: sessionId } = await params;
  const [initialData, sessions] = await Promise.all([
    consultationService.getChatRoomById(sessionId),
    consultationService.getAllSessions(),
  ]);

  return (
    <div className="min-h-dvh bg-lumi-base">
      <div className="mx-auto flex h-dvh max-w-md flex-col bg-lumi-base">
        <ConsultationHeader
          sessionId={sessionId}
          initialData={initialData}
          initialSessions={sessions}
        />
        <Main sessionId={sessionId} initialData={initialData} />
        <Footer sessionId={sessionId} />
        <DiscardEmptySessionOnLeave sessionId={sessionId} />
      </div>
    </div>
  );
}
