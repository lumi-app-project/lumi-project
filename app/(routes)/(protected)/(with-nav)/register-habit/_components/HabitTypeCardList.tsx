import { HABIT_TYPE_LABELS, HabitTypeKey } from '@/app/features/habit/habit.type';
import { HabitTypeIcon } from './HabitTypeIcons';
import { SelectCard } from './SelectCard';

const habitTypes: { key: HabitTypeKey; label: string }[] = (
  Object.entries(HABIT_TYPE_LABELS) as [HabitTypeKey, string][]
).map(([key, label]) => ({ key, label }));

interface HabitTypesCardListProps {
  value: string | undefined;
  onChange: (typeKey: HabitTypeKey) => void;
}

export function HabitTypeCardList({ value, onChange }: HabitTypesCardListProps) {
  return (
    /* モバイル: 3列グリッド、sm以上: habitTypesの数に応じて自動フィット */
    <div
      className="grid grid-cols-3 gap-2 sm:grid-cols-5"
      role="group"
      aria-label="習慣のカテゴリを選択"
    >
      {habitTypes.map((type) => (
        <SelectCard
          key={type.key}
          type="button"
          className="flex h-20 w-full cursor-pointer flex-col items-center justify-center gap-1 focus-visible:ring-2 focus-visible:ring-lumi-primary focus-visible:outline-none sm:h-24"
          isSelected={value === type.key}
          onClick={() => onChange(type.key)}
          aria-pressed={value === type.key}
          aria-label={type.label}
        >
          <HabitTypeIcon type={type.key} />
          <span className="text-center text-xs leading-tight font-bold text-lumi-secondary sm:text-sm">
            {type.label}
          </span>
        </SelectCard>
      ))}
    </div>
  );
}
