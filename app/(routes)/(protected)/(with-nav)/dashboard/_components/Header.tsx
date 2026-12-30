import { AlertSignoutDialog } from './AlertSignoutDialog';
import { GuestBanner } from './GuestBanner';
import { LumiBrandLogo } from './LumiBrandLogo';
import { LumiConsultation } from './LumiConsultation';

export function Header() {
  return (
    <>
      <header className="sticky top-0 z-50 h-16 border-b border-lumi-border/30 bg-lumi-surface px-4 py-3 backdrop-blur-xl sm:px-6 sm:py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <LumiBrandLogo />

          <div className="flex shrink-0 items-center gap-2">
            <LumiConsultation />
            <AlertSignoutDialog />
          </div>
        </div>
      </header>
      <GuestBanner />
    </>
  );
}
