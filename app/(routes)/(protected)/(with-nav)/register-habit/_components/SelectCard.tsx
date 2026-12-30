import { cva, VariantProps } from 'class-variance-authority';
import { cn } from '@/app/utils/cn-utils';
import { ButtonHTMLAttributes, ReactNode } from 'react';

const SelectCardVariants = cva(
  'cursor-pointer rounded-xl bg-lumi-base/30 font-medium text-lumi-primary shadow transition-all duration-200 hover:border-2 hover:border-lumi-primary focus-visible:ring-2 focus-visible:ring-lumi-primary focus-visible:outline-none',
  {
    variants: {
      variant: {
        primary: '',
      },
      size: {
        sm: 'min-h-[44px] px-3 py-2 text-sm',
        md: 'min-h-[60px] px-4 py-3 text-base',
        lg: 'px-6 py-4 text-xl',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

interface SelectCardProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof SelectCardVariants> {
  children?: ReactNode;
  isSelected?: boolean;
}

export function SelectCard({
  children,
  className,
  variant,
  size,
  isSelected,
  ...props
}: SelectCardProps) {
  return (
    <button
      className={cn(
        SelectCardVariants({ variant, size }),
        className,
        isSelected && 'border-2 border-lumi-primary bg-lumi-primary/50',
      )}
      {...props}
    >
      {children}
    </button>
  );
}
