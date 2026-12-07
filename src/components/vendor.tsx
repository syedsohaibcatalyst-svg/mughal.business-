// Adapted from MIT-licensed Glass UI and Velora UI. See THIRD_PARTY_NOTICES.md.
import type { HTMLAttributes } from 'react';
import { LiquidCard } from './liquid/LiquidGlass';

const cn = (...classes: (string | undefined | false)[]) => classes.filter(Boolean).join(' ');

export const GlassCard = LiquidCard;
export const SpotlightCard = LiquidCard;

// ColorlibHQ/velora-ui: src/components/velora/bento-grid.tsx (BentoGrid only).
export function BentoGrid({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="bento-grid"
    className={cn('grid w-full grid-cols-1 gap-5 md:grid-cols-3', className)} {...props}>
    {children}
  </div>;
}

