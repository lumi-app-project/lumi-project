import { signout } from '@/app/auth/actions';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { useAtomValue } from 'jotai';
import { isGuestAtom } from '@/app/features/guest/guest.state';

export function AlertSignoutDialog() {
  const isGuest = useAtomValue(isGuestAtom);

  const handleSignOut = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    await signout();
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">
          <LogOut size={18} />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="bg-lumi-base">
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isGuest ? 'ゲスト体験を終了しますか？' : 'サインアウトをしますか？'}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isGuest
              ? 'ゲストのデータはサインアウトすると二度と開けません。'
              : 'サインアウトすると、次回ログイン時に再度認証が必要になります。'}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>キャンセル</AlertDialogCancel>
          <AlertDialogAction onClick={(e) => handleSignOut(e)}>
            {isGuest ? '体験を終了する' : 'サインアウト'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
