'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import type { LucideIcon } from 'lucide-react';

type NavigationIconProps = {
  href: string;
  label: string;
  icon: LucideIcon;
  isActive: boolean;
};

export function NavigationIcon({ href, label, icon: Icon, isActive }: NavigationIconProps) {
  return (
    <Link
      href={href}
      className="relative flex min-h-14 flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl focus-visible:ring-2 focus-visible:ring-lumi-primary focus-visible:outline-none"
      aria-label={label}
      aria-current={isActive ? 'page' : undefined}
    >
      {isActive && (
        <motion.div
          layoutId="activeBottomTab"
          className="absolute inset-1 rounded-xl bg-lumi-primary/12"
          transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
        />
      )}

      <div
        className={`relative z-10 rounded-xl p-2 transition-all duration-200 ${
          isActive ? 'text-lumi-primary' : 'text-lumi-muted'
        }`}
      >
        <Icon
          className={`h-6 w-6 transition-all duration-200 ${isActive ? 'scale-110' : ''}`}
          aria-hidden="true"
        />
      </div>

      <span
        className={`relative z-10 text-[10px] leading-none font-medium transition-colors duration-200 ${
          isActive ? 'font-semibold text-lumi-primary' : 'text-lumi-muted'
        }`}
      >
        {label}
      </span>
    </Link>
  );
}
