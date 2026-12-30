import { profileService } from '@/app/features/profile/profile.service';
import JotaiHydrator from './_components/JotaiHydrator';
import { Analytics } from '@vercel/analytics/next';
import { getAuthUser, isGuestUser } from '@/app/lib/auth';

// ログイン後の全ページ共通レイアウト（ナビの有無は子のルートグループで決める）
export default async function PagesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let profile = null;
  try {
    profile = await profileService.get();
  } catch {}

  let isGuest = false;
  try {
    isGuest = isGuestUser(await getAuthUser());
  } catch {}

  return (
    <JotaiHydrator profile={profile} isGuest={isGuest}>
      {children}
      <Analytics />
    </JotaiHydrator>
  );
}
