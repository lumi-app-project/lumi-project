'use client';

import { Textarea } from '@/components/ui/textarea';
import { useConsultation } from '@/app/features/consultation/consultation.state';
import { useState } from 'react';

interface FooterProps {
  sessionId: string;
}

export function Footer({ sessionId }: FooterProps) {
  const [input, setInput] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const { sendMessageMutation } = useConsultation(sessionId);

  const handleSubmit = async () => {
    if (!input.trim() || sendMessageMutation.isPending) return;
    setError(null);
    try {
      await sendMessageMutation.mutateAsync(input.trim());
      setInput('');
    } catch (e) {
      setError(e instanceof Error ? e.message : '送信に失敗しました');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <footer className="sticky bottom-0 z-30 bg-lumi-base pb-4">
      {error && (
        <p role="alert" className="mx-4 mb-2 text-xs text-red-400/90">
          {error}
        </p>
      )}
      <div className="mx-4 rounded-lg border-2 border-lumi-primary p-2">
        <Textarea
          placeholder={
            sendMessageMutation.isPending ? 'Lumiが考え中...' : 'Lumiに話しかけてみましょう...'
          }
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={sendMessageMutation.isPending}
          className="resize-none border-none bg-transparent focus-visible:ring-0"
        />
      </div>
    </footer>
  );
}
