import { ArrowLeft, Check, CircleCheck, RefreshCw } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'

import { Button, ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { Counter } from '../components/Counter'
import { Checkbox, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { Photo } from '../components/Photo'
import { ADD_ONS, BRAND, RETREATS, ROOMS } from '../data'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { KEYS, read, useStore, write, type Booking } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { addDays, formatDate, type Arrival } from '../shared/dates'
import { MAX_GUESTS, quote, validateBookingStep, type BookingInput, type FieldErrors } from '../shared/validation'
import { useArrivals } from './Retreat'

const STEPS = ['Your trip', 'Extras', 'Your details'] as const
const DIETS = ['No requirements', 'Vegetarian', 'Vegan', 'Jain', 'Gluten-free', 'Other (add a note)']

type Draft = Omit<BookingInput, 'terms'> & { terms: boolean; step: number }

function blank(slug: string): Draft {
  return { retreat: slug, date: '', guests: 2, room: 'standard', addOns: [], name: '', email: '', phone: '', diet: DIETS[0], notes: '', terms: false, step: 0 }
}

function Stepper({ step }: { step: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Booking steps">
      {STEPS.map((s, i) => (
        <li key={s} className="flex items-center gap-2 text-[13px]" aria-current={i === step ? 'step' : undefined}>
          <span
            className={cx(
              'round inline-flex size-7 items-center justify-center rounded-full text-[12px] font-semibold transition-colors',
              i < step ? 'bg-moss text-white' : i === step ? 'bg-ink text-white' : 'bg-mist text-muted',
            )}
          >
            {i < step ? <Check className="size-3.5" aria-hidden /> : i + 1}
          </span>
          <span className={i === step ? 'font-medium text-ink' : 'text-muted'}>{s}</span>
        </li>
      ))}
    </ol>
  )
}

function DateGrid({ arrivals, value, onChange, error }: { arrivals: Arrival[]; value: string; onChange: (d: string) => void; error?: string }) {
  return (
    <fieldset>
      <legend className="text-[13px] font-medium text-ink">Arrival date</legend>
      <div role="radiogroup" aria-label="Arrival date" aria-invalid={error ? true : undefined} className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {arrivals.map((a) => {
          const full = a.placesLeft === 0
          const on = value === a.date
          return (
            <button
              key={a.date}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={full}
              onClick={() => onChange(a.date)}
              className={cx(
                'flex min-h-14 flex-col items-start justify-center rounded-[var(--radius-sm)] border px-3 py-2 text-left transition-colors',
                on ? 'border-ink bg-ink text-white' : error ? 'border-danger text-ink hov:border-ink' : 'border-line text-ink hov:border-ink',
                full && 'opacity-50',
              )}
            >
              <span className="text-[14px] font-medium">{formatDate(a.date, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
              <span className={cx('text-[12px]', on ? 'text-white/80' : a.quiet ? 'text-moss' : 'text-muted')}>{full ? 'Full' : a.quiet ? 'Quiet week, 15% less' : `${a.placesLeft} places left`}</span>
            </button>
          )
        })}
      </div>
      {error && <p className="mt-2 text-[13px] text-danger">{error}</p>}
    </fieldset>
  )
}

export function Book() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const { money, addBooking } = useStore()
  useDocumentTitle('Book a trip')

  const initial = RETREATS.find((r) => r.slug === slug)?.slug ?? RETREATS[0].slug
  const [draft, setDraft] = useState<Draft>(() => {
    const saved = read<Draft | null>(KEYS.draft, null)
    if (saved && (!slug || saved.retreat === slug)) return { ...blank(initial), ...saved, ...(params.get('date') ? { date: params.get('date')! } : {}) }
    return { ...blank(initial), date: params.get('date') ?? '' }
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<Booking | null>(null)
  const top = useRef<HTMLDivElement>(null)

  const retreat = RETREATS.find((r) => r.slug === draft.retreat) ?? RETREATS[0]
  const { load, retry } = useArrivals(retreat.slug)
  const arrivals = load.state === 'ready' ? load.arrivals : []
  const arrival = arrivals.find((a) => a.date === draft.date)
  const q = useMemo(() => quote(retreat, { guests: draft.guests, room: draft.room, addOns: draft.addOns, quiet: arrival?.quiet }), [retreat, draft.guests, draft.room, draft.addOns, arrival])

  useEffect(() => {
    if (!done) write(KEYS.draft, draft)
  }, [draft, done])

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => {
    setDraft((d) => ({ ...d, [k]: v }))
    if (errors[k as string]) setErrors(({ [k as string]: _, ...rest }) => rest)
  }
  const goto = (step: number) => {
    setDraft((d) => ({ ...d, step }))
    setErrors({})
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'start' }))
  }

  async function next(e: FormEvent) {
    e.preventDefault()
    const errs = validateBookingStep(draft.step, draft as unknown as Record<string, unknown>)
    setErrors(errs)
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      return
    }
    if (draft.step < 2) return goto(draft.step + 1)
    setSending(true)
    setFormError('')
    const { step: _step, ...input } = draft
    const res = await postJson<{ reference: string; total: number; deposit: number }>('/api/bookings', input)
    setSending(false)
    if (!res.ok) {
      setFormError(res.error)
      if (res.fieldErrors) setErrors(res.fieldErrors)
      return
    }
    const { terms: _t, ...rest } = input
    const booking: Booking = { ...rest, reference: res.data.reference, total: res.data.total, deposit: res.data.deposit, createdAt: new Date().toISOString(), status: 'Requested' }
    addBooking(booking)
    write(KEYS.draft, undefined)
    setDone(booking)
    requestAnimationFrame(() => top.current?.scrollIntoView({ block: 'start' }))
  }

  if (done)
    return (
      <Container narrow className="py-16 sm:py-24">
        <div ref={top} className="flex flex-col items-center text-center" role="status">
          <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }} className="round inline-flex size-16 items-center justify-center rounded-full bg-moss-soft text-moss">
            <CircleCheck className="size-8" aria-hidden />
          </motion.span>
          <p className="eyebrow mt-6">Request received</p>
          <h1 className="display mt-3 text-[40px] sm:text-[56px]">See you in the mountains</h1>
          <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-body">
            Your reference is <strong className="font-semibold text-ink">{done.reference}</strong>. Abhishek will email {done.email} within a day to confirm the cab, the room and the advance of {money(done.deposit)}.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/trips" variant="ink" chevron>
              View my trips
            </ButtonLink>
            <ButtonLink to="/activities" variant="outline">
              Plan your days
            </ButtonLink>
          </div>
        </div>
      </Container>
    )

  return (
    <Container className="py-12 sm:py-16">
      <div ref={top} className="scroll-mt-28">
        <Link to={`/retreats/${retreat.slug}`} className="inline-flex min-h-10 items-center gap-1.5 text-[14px] text-body hov:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> {retreat.name}
        </Link>
        <h1 className="display mt-4 text-[40px] sm:text-[54px]">Book your trip</h1>
        <div className="mt-6">
          <Stepper step={draft.step} />
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-16">
        <form onSubmit={next} noValidate className="flex flex-col gap-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={draft.step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }} className="flex flex-col gap-8">
              {draft.step === 0 && (
                <>
                  <Field label="Trip" error={errors.retreat}>
                    <Select
                      value={draft.retreat}
                      onChange={(e) => {
                        set('retreat', e.target.value)
                        set('date', '')
                      }}
                    >
                      {RETREATS.map((r) => (
                        <option key={r.slug} value={r.slug}>
                          {r.name}, {r.nights} nights
                        </option>
                      ))}
                    </Select>
                  </Field>
                  {load.state === 'loading' && (
                    <div aria-busy="true" aria-label="Loading dates" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="skeleton h-14 rounded-[var(--radius-sm)]" />
                      ))}
                    </div>
                  )}
                  {load.state === 'error' && (
                    <FormMessage tone="error">
                      We could not load dates.{' '}
                      <button type="button" onClick={retry} className="inline-flex min-h-10 items-center gap-1 font-medium underline">
                        <RefreshCw className="size-3.5" aria-hidden /> Try again
                      </button>
                    </FormMessage>
                  )}
                  {load.state === 'ready' && <DateGrid arrivals={arrivals} value={draft.date} onChange={(d) => set('date', d)} error={errors.date} />}
                  <div className="border-y border-line">
                    <Counter label="Travellers" note={`Up to ${MAX_GUESTS} on a private trip`} value={draft.guests} min={1} max={MAX_GUESTS} onChange={(n) => set('guests', n)} error={errors.guests} />
                    {errors.guests && <p className="pb-3 text-[13px] text-danger">{errors.guests}</p>}
                  </div>
                  <fieldset>
                    <legend className="text-[13px] font-medium text-ink">Where you stay</legend>
                    <div className="mt-2 grid gap-3 sm:grid-cols-3">
                      {ROOMS.map((r) => {
                        const on = draft.room === r.id
                        return (
                          <label key={r.id} className={cx('group relative flex cursor-pointer flex-col border transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-moss has-[:focus-visible]:[outline-style:solid]', on ? 'border-ink' : 'border-line hov:border-line-strong')}>
                            <input type="radio" name="room" value={r.id} checked={on} onChange={() => set('room', r.id)} className="sr-only" />
                            <Photo name={r.image} alt="" className="aspect-[16/10]" />
                            <span className="flex flex-1 flex-col gap-1 p-4">
                              <span className="flex items-center justify-between text-[15px] font-medium text-ink">
                                {r.name}
                                {on && <Check className="size-4 text-moss" aria-hidden />}
                              </span>
                              <span className="text-[13px] text-muted">
                                {r.size}, sleeps {r.sleeps}
                              </span>
                              <span className="mt-1 text-[13px] text-ink">{r.supplement ? `+${money(r.supplement)} per guest per night` : 'Included'}</span>
                            </span>
                          </label>
                        )
                      })}
                    </div>
                    {errors.room && <p className="mt-2 text-[13px] text-danger">{errors.room}</p>}
                  </fieldset>
                </>
              )}

              {draft.step === 1 && (
                <fieldset>
                  <legend className="text-[13px] font-medium text-ink">Add to your trip (optional)</legend>
                  <div className="mt-3 flex flex-col divide-y divide-line border-y border-line">
                    {ADD_ONS.map((a) => (
                      <div key={a.id} className="flex items-center justify-between gap-4 py-3">
                        <Checkbox
                          label={a.name}
                          checked={draft.addOns.includes(a.id)}
                          onChange={(e) => set('addOns', e.target.checked ? [...draft.addOns, a.id] : draft.addOns.filter((x) => x !== a.id))}
                        />
                        <span className="shrink-0 text-right text-[13px] text-muted">
                          {money(a.price)} per {a.per}
                        </span>
                      </div>
                    ))}
                  </div>
                  {errors.addOns && <p className="mt-2 text-[13px] text-danger">{errors.addOns}</p>}
                </fieldset>
              )}

              {draft.step === 2 && (
                <>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Lead traveller’s full name" error={errors.name} className="sm:col-span-2">
                      <Input autoComplete="name" value={draft.name} onChange={(e) => set('name', e.target.value)} />
                    </Field>
                    <Field label="Email" error={errors.email}>
                      <Input type="email" autoComplete="email" value={draft.email} onChange={(e) => set('email', e.target.value)} />
                    </Field>
                    <Field label="Phone" hint="With country code" error={errors.phone}>
                      <Input type="tel" autoComplete="tel" value={draft.phone} onChange={(e) => set('phone', e.target.value)} />
                    </Field>
                    <Field label="Food needs" className="sm:col-span-2">
                      <Select value={draft.diet} onChange={(e) => set('diet', e.target.value)}>
                        {DIETS.map((d) => (
                          <option key={d}>{d}</option>
                        ))}
                      </Select>
                    </Field>
                    <Field label="Anything we should know?" optional error={errors.notes} className="sm:col-span-2">
                      <Textarea value={draft.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Arrival time, altitude concerns, celebrations, a child seat…" />
                    </Field>
                  </div>
                  <Checkbox
                    checked={draft.terms}
                    onChange={(e) => set('terms', e.target.checked)}
                    error={errors.terms}
                    label={
                      <>
                        I accept the booking conditions: a 25% advance, refundable up to 15 days before the start. Questions?{' '}
                        <Link to="/contact" className="text-link">
                          Ask us
                        </Link>
                        .
                      </>
                    }
                  />
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {formError && <FormMessage tone="error">{formError}</FormMessage>}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
            {draft.step > 0 ? (
              <Button variant="ghost" icon={<ArrowLeft className="size-4" aria-hidden />} onClick={() => goto(draft.step - 1)}>
                Back
              </Button>
            ) : (
              <span />
            )}
            <Button type="submit" variant="ink" size="lg" loading={sending} chevron={draft.step < 2}>
              {draft.step < 2 ? `Continue to ${STEPS[draft.step + 1].toLowerCase()}` : sending ? 'Sending request' : 'Request booking'}
            </Button>
          </div>
        </form>

        <aside className="lg:sticky lg:top-[112px] lg:self-start" aria-label="Booking summary">
          <div className="bg-mist">
            <Photo name={retreat.image} alt="" className="aspect-[16/9]" />
            <div className="p-6">
              <h2 className="display text-[26px]">{retreat.name}</h2>
              <p className="mt-1 text-[14px] text-body">
                {draft.date ? `${formatDate(draft.date, { day: 'numeric', month: 'short' })} to ${formatDate(addDays(draft.date, retreat.nights))}` : 'Choose a date'}
              </p>
              <dl className="mt-5 flex flex-col gap-2 border-t border-line-strong/60 pt-4 text-[14px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-body">
                    {money(retreat.price)} × {draft.guests} {draft.guests === 1 ? 'guest' : 'guests'}
                  </dt>
                  <dd className="text-ink">{money(q.stay)}</dd>
                </div>
                {q.supplement > 0 && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-body">{ROOMS.find((r) => r.id === draft.room)?.name}</dt>
                    <dd className="text-ink">{money(q.supplement)}</dd>
                  </div>
                )}
                {q.extras.map((x) => (
                  <div key={x.id} className="flex justify-between gap-4">
                    <dt className="text-body">{x.name}</dt>
                    <dd className="text-ink">{money(x.total)}</dd>
                  </div>
                ))}
                {q.discount > 0 && (
                  <div className="flex justify-between gap-4 text-moss">
                    <dt>Quiet week</dt>
                    <dd>−{money(q.discount)}</dd>
                  </div>
                )}
                <div className="mt-2 flex justify-between gap-4 border-t border-line-strong/60 pt-3 text-[16px] font-semibold text-ink">
                  <dt>Total</dt>
                  <dd>{money(q.total)}</dd>
                </div>
                <div className="flex justify-between gap-4 text-[13px] text-muted">
                  <dt>Advance due on confirmation</dt>
                  <dd>{money(q.deposit)}</dd>
                </div>
              </dl>
              <p className="mt-5 text-[12px] leading-relaxed text-muted">Prices are in Indian rupees. {BRAND.hours}.</p>
            </div>
          </div>
        </aside>
      </div>
    </Container>
  )
}
