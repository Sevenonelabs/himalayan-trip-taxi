import type { ReactNode } from 'react'

import { LogoMark } from './Logo'

/** Quiet placeholder for a list with nothing in it, with one way forward. */
export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-4 bg-mist px-6 py-16 text-center">
      <LogoMark className="h-10 w-auto text-line-strong" />
      <h2 className="display text-[28px]">{title}</h2>
      <p className="max-w-[420px] text-[15px] leading-relaxed text-body">{body}</p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
