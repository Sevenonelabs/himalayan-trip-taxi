import { ChevronRight, LoaderCircle } from 'lucide-react'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

export type ButtonVariant = 'ink' | 'outline' | 'pine' | 'light' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'round relative inline-flex select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-sans font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] pressed:scale-[0.98] disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45'

const variants: Record<ButtonVariant, string> = {
  ink: 'bg-ink text-white hov:bg-pine pressed:bg-pine-3',
  outline: 'border border-line-strong bg-paper text-ink hov:border-ink pressed:bg-mist',
  pine: 'bg-pine text-white hov:bg-pine-2 pressed:bg-pine-3',
  light: 'bg-white text-ink shadow-[0_6px_20px_-10px_rgb(0_0_0/0.35)] hov:bg-snow pressed:bg-mist-2',
  ghost: 'text-ink hov:bg-mist pressed:bg-mist-2',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[13px]',
  md: 'h-11 px-5 text-[14px]',
  lg: 'h-12 px-7 text-[15px]',
}

export function buttonClass(variant: ButtonVariant = 'ink', size: ButtonSize = 'md', className?: string) {
  return cx(base, variants[variant], sizes[size], className)
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; icon?: ReactNode; iconRight?: ReactNode; chevron?: boolean }

const Chevron = () => <ChevronRight className="-mr-1 size-4 transition-transform duration-[var(--duration-base)] group-hov:translate-x-0.5" aria-hidden />

export function Button({
  variant = 'ink',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  chevron,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button type={type} className={buttonClass(variant, size, cx('group', className))} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {loading ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : icon}
      <span>{children}</span>
      {!loading && (iconRight ?? (chevron && <Chevron />))}
    </button>
  )
}

export function ButtonLink({ variant = 'ink', size = 'md', icon, iconRight, chevron, className, children, ...rest }: Common & LinkProps) {
  return (
    <Link className={buttonClass(variant, size, cx('group', className))} {...rest}>
      {icon}
      <span>{children}</span>
      {iconRight ?? (chevron && <Chevron />)}
    </Link>
  )
}

export function ButtonAnchor({ variant = 'ink', size = 'md', icon, iconRight, chevron, className, children, ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={buttonClass(variant, size, cx('group', className))} {...rest}>
      {icon}
      <span>{children}</span>
      {iconRight ?? (chevron && <Chevron />)}
    </a>
  )
}

const iconTones = {
  default: 'border border-line bg-paper text-ink hov:border-ink pressed:bg-mist',
  mist: 'bg-mist text-ink hov:bg-mist-2',
  ink: 'bg-ink text-white hov:bg-pine',
  light: 'bg-white/90 text-ink shadow-sm backdrop-blur hov:bg-white',
  bare: 'text-current hov:bg-current/10',
}

/** Round icon-only button. Always pass an aria-label. */
export function IconButton({
  className,
  tone = 'default',
  size = 'md',
  pressed,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: keyof typeof iconTones; size?: 'sm' | 'md'; pressed?: boolean; 'aria-label': string }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cx(
        'round inline-flex shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform,border-color] duration-[var(--duration-fast)] pressed:scale-95 disabled:pointer-events-none disabled:opacity-40',
        size === 'md' ? 'size-11' : 'size-10',
        iconTones[tone],
        className,
      )}
      {...rest}
    />
  )
}
