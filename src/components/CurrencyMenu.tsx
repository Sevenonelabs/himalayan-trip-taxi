import { Check, ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'

import { CURRENCIES } from '../data'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'

/** Currency picker in the navigation. Prices across the site follow it, and it is remembered. */
export function CurrencyMenu({ className, align = 'right' }: { className?: string; align?: 'left' | 'right' }) {
  const { currency, setCurrency } = useStore()
  const [open, setOpen] = useState(false)
  const id = useId()
  const btn = useRef<HTMLButtonElement>(null)
  const items = useRef<(HTMLButtonElement | null)[]>([])
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const i = CURRENCIES.findIndex((c) => c.code === currency)
    requestAnimationFrame(() => items.current[i]?.focus())
    const onDown = (e: MouseEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  const close = () => {
    setOpen(false)
    btn.current?.focus()
  }
  const onKey = (e: KeyboardEvent) => {
    const list = items.current.filter(Boolean) as HTMLButtonElement[]
    const found = list.indexOf(document.activeElement as HTMLButtonElement)
    const i = found >= 0 ? found : CURRENCIES.findIndex((c) => c.code === currency)
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      list[(i + 1) % list.length]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      list[(i - 1 + list.length) % list.length]?.focus()
    } else if (e.key === 'Tab') setOpen(false)
  }

  return (
    <div ref={wrap} className={cx('relative', className)} onKeyDown={open ? onKey : undefined}>
      <button
        ref={btn}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`Currency: ${currency}`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => !open && e.key === 'ArrowDown' && (e.preventDefault(), e.stopPropagation(), setOpen(true))}
        className="round inline-flex h-10 items-center gap-1 rounded-full px-3 text-[14px] text-ink transition-colors hov:bg-mist"
      >
        {currency}
        <ChevronDown className={cx('size-3.5 transition-transform duration-[var(--duration-base)]', open && 'rotate-180')} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            role="menu"
            aria-label="Currency"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className={cx('absolute top-full z-50 mt-2 w-56 rounded-[var(--radius-md)] border border-line bg-paper p-1.5 shadow-lift', align === 'right' ? 'right-0' : 'left-0')}
          >
            {CURRENCIES.map((c, i) => (
              <button
                key={c.code}
                ref={(el) => {
                  items.current[i] = el
                }}
                type="button"
                role="menuitemradio"
                aria-checked={c.code === currency}
                onClick={() => {
                  setCurrency(c.code)
                  close()
                }}
                className="flex h-10 w-full items-center gap-3 rounded-[var(--radius-sm)] px-3 text-left text-[14px] text-ink hov:bg-mist focus-visible:bg-mist focus-visible:outline-none"
              >
                <span className="w-9 font-medium">{c.code}</span>
                <span className="flex-1 text-muted">{c.label}</span>
                {c.code === currency && <Check className="size-4 text-moss" aria-hidden />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
