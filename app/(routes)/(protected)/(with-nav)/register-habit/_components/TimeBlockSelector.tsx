import { NewHabitInput } from '@/app/features/habit/habit.type';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface TimeBlockSelectorProps {
  value?: string;
  onChange: (key: keyof NewHabitInput, val: string) => void;
}

export function TimeBlockSelector({ value, onChange }: TimeBlockSelectorProps) {
  return (
    <Select value={value} onValueChange={(val) => onChange('time_block', val)}>
      <SelectTrigger
        className="min-h-[52px] cursor-pointer rounded-2xl border-lumi-border bg-lumi-base/50 text-lumi-fg transition-all focus:ring-2 focus:ring-lumi-primary"
        aria-label="時間帯を選択"
      >
        <SelectValue placeholder="時間帯を選択" />
      </SelectTrigger>
      <SelectContent className="rounded-2xl border-lumi-border bg-lumi-surface text-lumi-fg">
        <SelectGroup>
          <SelectLabel className="text-lumi-muted/70">タイムブロック</SelectLabel>
          <SelectItem
            value="morning"
            className="min-h-[40px] cursor-pointer focus:bg-lumi-base focus:text-lumi-primary"
          >
            朝方 (6:00 - 10:00)
          </SelectItem>
          <SelectItem
            value="daytime"
            className="min-h-[40px] cursor-pointer focus:bg-lumi-base focus:text-lumi-primary"
          >
            日中 (10:00 - 16:00)
          </SelectItem>
          <SelectItem
            value="evening"
            className="min-h-[40px] cursor-pointer focus:bg-lumi-base focus:text-lumi-primary"
          >
            夕方 (16:00 - 18:00)
          </SelectItem>
          <SelectItem
            value="night"
            className="min-h-[40px] cursor-pointer focus:bg-lumi-base focus:text-lumi-primary"
          >
            夜 (18:00 - 22:00)
          </SelectItem>
          <SelectItem
            value="midnight"
            className="min-h-[40px] cursor-pointer focus:bg-lumi-base focus:text-lumi-primary"
          >
            深夜 (22:00 - 25:00)
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
