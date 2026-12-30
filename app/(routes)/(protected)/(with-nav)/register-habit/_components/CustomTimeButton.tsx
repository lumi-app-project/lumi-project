import { Label } from '@/components/ui/label';
import { SelectCard } from './SelectCard';
import { useState } from 'react';
import { Input } from '@/components/ui/input';

interface CustomTimeButtonProps {
  isSelected: boolean;
  onChange: (val: string) => void;
}

export function CustomTimeButton({ isSelected, onChange }: CustomTimeButtonProps) {
  const [isClicked, setIsClicked] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState<string>('');

  return isClicked ? (
    <SelectCard
      type="button"
      className="min-h-[60px] w-full cursor-pointer border-2 hover:border-lumi-primary"
      isSelected={isSelected}
      aria-label="カスタム時間を入力"
    >
      <Input
        className="h-9 rounded-xl border border-lumi-secondary bg-transparent px-1 text-center text-sm text-lumi-fg"
        type="number"
        min="1"
        max="480"
        placeholder="分"
        autoFocus
        aria-label="カスタム時間（分）"
        onChange={(e) => setInputValue(e.target.value)}
        onBlur={() => {
          setIsClicked(false);
          if (inputValue && Number(inputValue) > 0) onChange(inputValue);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            setIsClicked(false);
            if (inputValue && Number(inputValue) > 0) onChange(inputValue);
          }
        }}
      />
    </SelectCard>
  ) : (
    <SelectCard
      type="button"
      className="min-h-[60px] w-full cursor-pointer border-2 hover:border-lumi-primary focus-visible:ring-2 focus-visible:ring-lumi-primary focus-visible:outline-none"
      isSelected={isSelected}
      onClick={() => setIsClicked(true)}
      aria-label="カスタム時間を設定"
      aria-pressed={isSelected}
    >
      <div className="flex flex-col items-center justify-center gap-0.5">
        <Label className="pointer-events-none text-xs leading-tight font-bold text-lumi-primary sm:text-sm">
          {isSelected ? `${inputValue}` : '自由'}
        </Label>
        <span className="pointer-events-none text-[10px] text-lumi-primary/50">min</span>
      </div>
    </SelectCard>
  );
}
