'use client';

import { useState } from 'react';
import { UserRound } from 'lucide-react';
import { signInAsGuest } from '@/app/auth/actions';
import { translateAuthError } from '@/app/lib/authValidation';
import { Button } from '@/components/ui/button';
import { cn } from '@/app/utils/cn-utils';

type Props = {
  className?: string;
};

// 登録なしでアプリを体験するためのボタン（ログイン画面・トップページで使う）
export function GuestLoginButton({ className }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setLoading(true);
    setError(null);
    // 成功時は signInAsGuest 内の redirect でページが切り替わる
    const result = await signInAsGuest();
    if (result?.error) {
      setError(translateAuthError(result.error));
      setLoading(false);
    }
  };

  return (
    <div className={cn('w-full', className)}>
      <Button
        type="button"
        variant="outline"
        onClick={handleClick}
        disabled={loading}
        className="h-auto w-full gap-2 rounded-xl border-lumi-primary/30 bg-lumi-surface/50 py-2.5 text-sm text-lumi-fg transition-all duration-200 hover:border-lumi-primary/55 hover:text-lumi-primary active:scale-[0.98]"
      >
        {loading ? (
          <>
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-lumi-primary/40 border-t-lumi-primary" />
            準備しています...
          </>
        ) : (
          <>
            <UserRound size={16} aria-hidden="true" />
            ゲストとして体験する
            <span className="text-[0.65rem] text-lumi-muted">（登録不要）</span>
          </>
        )}
      </Button>
      {error && (
        <p role="alert" className="mt-1.5 text-[0.72rem] text-red-400/90">
          {error}
        </p>
      )}
    </div>
  );
}
