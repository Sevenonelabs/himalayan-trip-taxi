import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** The page's content width: 1440 wide with 80px gutters on desktop, 20px on phones. */
export function Container({ children, className, narrow = false }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return <div className={cx('mx-auto w-full px-5 sm:px-8 lg:px-20', narrow ? 'max-w-[1100px]' : 'max-w-[1440px]', className)}>{children}</div>
}
