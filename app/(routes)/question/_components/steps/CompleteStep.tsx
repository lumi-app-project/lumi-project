'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { completeOnboarding } from '@/app/auth/actions';
import { OnboardingAnswers } from '../types';
import { useProfile } from '@/app/features/profile/profile.state';
import { UpdateProfileInput } from '@/app/features/profile/profile.type';
import { getTimeBlockScore } from '@/app/utils/getTimeBlockScore';
import { getHabitDurationScore } from '@/app/utils/getHabitDurationScore';

interface CompleteStepProps {
  onBack: () => void;
  answer: OnboardingAnswers;
}

export function CompleteStep({ onBack, answer }: CompleteStepProps) {
  const [loading, setLoading] = useState(false);
  const { updateProfile } = useProfile();

  const userAnswer: UpdateProfileInput = {
    maxFocusTime: answer.avg_task_duration,
    maxFocusTimeScore: getHabitDurationScore(answer.avg_task_duration),
    peakTimeBlock: answer.peak_performance_time,
    peakTimeBlockScore: getTimeBlockScore(answer.peak_performance_time),
    typeRankingScore: answer.userBaseHabitPriority,
  };

  const handleComplete = async () => {
    setLoading(true);

    updateProfile(userAnswer);
    await completeOnboarding();
  };

  return (
    <div className="flex h-full flex-col justify-between px-10 py-6">
      <div className="flex flex-1 flex-col items-center justify-center space-y-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <h2 className="text-[1.6rem] leading-tight font-bold tracking-tight text-lumi-fg">
            ありがとうございます！
          </h2>
          <p className="mt-3 text-[0.85rem] leading-relaxed text-lumi-muted/50">
            Lumiがあなたに合った体験を用意します。
            <br />
            一緒に習慣を育てていきましょう。
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex justify-between"
      >
        <button
          onClick={onBack}
          disabled={loading}
          className="rounded-xl border border-lumi-border/30 px-8 py-3 text-sm font-semibold text-lumi-muted/60 transition-all duration-200 hover:border-lumi-primary/40 active:scale-[0.98] disabled:opacity-40"
        >
          戻る
        </button>
        <button
          onClick={handleComplete}
          disabled={loading}
          className="rounded-xl px-8 py-3 text-sm font-semibold text-lumi-base transition-all duration-200 active:scale-[0.98] disabled:opacity-60"
          style={{
            background:
              'linear-gradient(135deg, var(--lumi-primary) 0%, var(--lumi-secondary) 55%, var(--lumi-primary-hover) 100%)',
            boxShadow: '0 4px 20px color-mix(in srgb, var(--lumi-primary) 35%, transparent)',
          }}
        >
          {loading ? '保存中...' : 'ダッシュボードへ'}
        </button>
      </motion.div>
    </div>
  );
}
function getDurationScore(avg_task_duration: string): number | undefined {
  throw new Error('Function not implemented.');
}
