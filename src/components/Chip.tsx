import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

const tones = {
  light: 'bg-white/95 text-ink shadow-[0_2px_10px_-4px_rgb(0_0_0/0.3)] backdrop-blur',
  mist: 'bg-mist text-ink',
  moss: 'bg-moss-soft text-moss-2',
  ink: 'bg-ink text-white',
  danger: 'bg-danger-soft text-danger',
  outline: 'border border-line-strong text-ink',
}

/** Small rounded label: amenity flags on photos, seasons, booking status. */
export function Chip({ children, icon, tone = 'mist', className }: { children: ReactNode; icon?: ReactNode; tone?: keyof typeof tones; className?: string }) {
  return <span className={cx('round inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium whitespace-nowrap', tones[tone], className)}>{icon}{children}</span>
}
