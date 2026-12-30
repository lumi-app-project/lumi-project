'use client';

import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export function LumiBrandLogo() {
  return (
    <motion.div
      className="flex items-center gap-2.5"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* グロウオーブアイコン */}
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-lumi-primary/25 blur-md" />
        <motion.div
          className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-lumi-primary to-lumi-secondary shadow-lg"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sparkles size={13} className="text-white drop-shadow-sm" />
        </motion.div>
      </div>

      {/* ロゴテキスト */}
      <div className="flex flex-col gap-0.5 leading-none">
        <span className="bg-gradient-to-r from-lumi-primary to-lumi-secondary bg-clip-text text-2xl font-black tracking-tight text-transparent select-none">
          Lumi
        </span>
      </div>
    </motion.div>
  );
}
