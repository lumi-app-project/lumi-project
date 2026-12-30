'use client';

import { useHydrateAtoms } from 'jotai/utils';
import { profileAtom } from '@/app/features/profile/profile.state';
import type { Profile } from '@/app/features/profile/profile.type';
import { isGuestAtom } from '@/app/features/guest/guest.state';

type Props = {
  profile: Profile | null;
  isGuest: boolean;
  children: React.ReactNode;
};

export default function JotaiHydrator({ profile, isGuest, children }: Props) {
  useHydrateAtoms([
    [profileAtom, profile],
    [isGuestAtom, isGuest],
  ] as const);

  return <>{children}</>;
}
