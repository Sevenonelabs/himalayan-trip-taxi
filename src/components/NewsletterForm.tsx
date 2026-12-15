import { ArrowRight, Check } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { validateSubscribe } from '../shared/validation'
import { useToast } from './Toast'

/** Email capture posting to /api/subscribe, with inline error and success states. */
export function NewsletterForm({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  const toast = useToast()
  const id = useId()
  const dark = tone === 'dark'

  async function submit(e: FormEvent) {
    e.preventDefault()
    const errs = validateSubscribe({ email })
    if (errs.email) return setError(errs.email)
    setError('')
    setState('loading')
    const res = await postJson('/api/subscribe', { email })
    if (!res.ok) {
      setState('idle')
      return setError(res.fieldErrors?.email ?? res.error)
    }
    setState('done')
    toast('You are on the list. Expect our next letter at the turn of the season.')
  }

  if (state === 'done')
    return (
      <p role="status" className={cx('flex h-12 items-center gap-2 text-[14px]', dark ? 'text-snow' : 'text-moss', className)}>
        <Check className="size-4" aria-hidden /> Thank you. You are on the list.
      </p>
    )

  return (
    <form onSubmit={submit} noValidate className={className}>
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <div className={cx('round flex h-12 items-center rounded-full border pr-1 pl-5 transition-colors', dark ? 'border-white/30 focus-within:border-white' : 'border-line-strong bg-paper focus-within:border-ink', error && (dark ? 'border-[#f2b8af]' : 'border-danger'))}>
        <input
          id={id}
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          className={cx('h-full min-w-0 flex-1 bg-transparent text-[14px] focus:outline-none', dark ? 'text-white placeholder:text-white/60' : 'text-ink placeholder:text-muted')}
        />
        <button
          type="submit"
          aria-label="Subscribe"
          disabled={state === 'loading'}
          className={cx('round inline-flex size-10 shrink-0 items-center justify-center rounded-full transition-colors disabled:opacity-60', dark ? 'bg-snow text-pine hover:bg-white on-dark' : 'bg-ink text-white hover:bg-pine')}
        >
          <ArrowRight className={cx('size-4', state === 'loading' && 'animate-pulse')} aria-hidden />
        </button>
      </div>
      {error && (
        <p id={`${id}-err`} className={cx('mt-2 pl-5 text-[13px]', dark ? 'text-[#f2b8af]' : 'text-danger')}>
          {error}
        </p>
      )}
    </form>
  )
}
