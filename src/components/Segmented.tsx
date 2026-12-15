import { useRef, type KeyboardEvent } from 'react'

import { cx } from '../lib/cx'

/** A radio group drawn as a row of pills. Arrow keys move the choice, as in a native radio group. */
export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
  className,
  tone = 'light',
}: {
  value: T
  options: { value: T; label: string; count?: number }[]
  onChange: (v: T) => void
  label: string
  className?: string
  tone?: 'light' | 'mist'
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (i + d + options.length) % options.length
    onChange(options[n].value)
    refs.current[n]?.focus()
  }
  return (
    <div role="radiogroup" aria-label={label} className={cx('inline-flex max-w-full flex-wrap gap-1 rounded-full p-1', tone === 'light' ? 'border border-line bg-paper' : 'bg-mist', className)}>
      {options.map((o, i) => {
        const on = value === o.value
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onKeyDown={(e) => onKey(e, i)}
            onClick={() => onChange(o.value)}
            className={cx(
              'inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium transition-colors duration-[var(--duration-fast)]',
              on ? 'bg-ink text-white' : 'text-ink hov:bg-mist-2',
            )}
          >
            {o.label}
            {o.count !== undefined && <span className={cx('tabular-nums', on ? 'text-white/70' : 'text-muted')}>{o.count}</span>}
          </button>
        )
      })}
    </div>
  )
}
