import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** Eyebrow, capitalised Garamond headline and a short intro, centred by default. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'center',
  as: Tag = 'h2',
  size = 'lg',
  className,
  id,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'center' | 'left'
  as?: 'h1' | 'h2' | 'h3'
  size?: 'xl' | 'lg' | 'md'
  className?: string
  id?: string
}) {
  return (
    <div className={cx('flex flex-col gap-4', align === 'center' ? 'mx-auto items-center text-center' : 'items-start', className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id} className={cx('display text-ink', size === 'xl' ? 'text-[42px] sm:text-[58px]' : size === 'lg' ? 'text-[34px] sm:text-[46px]' : 'text-[26px] sm:text-[32px]')}>
        {title}
      </Tag>
      {intro && <div className={cx('text-[15px] leading-[1.6] text-body', align === 'center' ? 'max-w-[560px]' : 'max-w-[520px]')}>{intro}</div>}
    </div>
  )
}
