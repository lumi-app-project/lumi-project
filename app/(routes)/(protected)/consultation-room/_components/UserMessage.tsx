import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

export function UserMessage() {
  return (
    <div className="flex justify-end">
      <UserMessageCard />
    </div>
  );
}

function UserMessageCard() {
  return (
    <div className="flex flex-row-reverse items-end gap-2">
      <div className="max-w-[70%] rounded-2xl rounded-br-sm bg-[#3d59a1] px-4 py-2.5 text-sm leading-relaxed text-[#c0caf5]">
        User Message
      </div>
    </div>
  );
}
