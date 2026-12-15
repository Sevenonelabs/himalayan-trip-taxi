import { Link } from 'react-router'

import { BRAND } from '../data'
import { cx } from '../lib/cx'

/** The peaks-and-sun mark. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 26" className={className} aria-hidden fill="currentColor">
      <path d="M0 26 12.6 7.4l5.2 7.8 4.6-6.6L34 26Z" />
      <path d="M17.8 15.2 22.4 8.6 30.8 21.2l-3.4.2-5-7.6-3 4.4Z" opacity=".55" />
      <path d="M5.4 26 10.2 19l2.6 3.4 2.2-2.8L19.6 26Z" fill="#fff" opacity=".9" />
      <circle cx="35.4" cy="6" r="3.6" />
    </svg>
  )
}

/** Mark over a Garamond wordmark, as the brand appears on the taxi door. */
export function Logo({ className, light = false, size = 'md' }: { className?: string; light?: boolean; size?: 'md' | 'lg' }) {
  const isLg = size === 'lg'
  return (
    <Link
      to="/"
      className={cx('inline-flex min-h-10 flex-col items-center justify-center', isLg ? 'gap-1.5' : 'gap-1', light ? 'text-snow on-dark' : 'text-moss', className)}
      aria-label={`${BRAND.name}, home`}
    >
      <LogoMark className={cx('w-auto', isLg ? 'h-9 sm:h-10' : 'h-7')} />
      <span className={cx('font-display leading-none font-semibold tracking-[0.06em] uppercase', isLg ? 'text-[17px] sm:text-[19px]' : 'text-[14px]')}>{BRAND.name}</span>
    </Link>
  )
}
