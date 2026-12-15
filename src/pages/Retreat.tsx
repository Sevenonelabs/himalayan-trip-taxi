import { Check, Gauge, Moon, RefreshCw, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'

import { Accordion } from '../components/Accordion'
import { Button, ButtonLink } from '../components/Button'
import { Chip } from '../components/Chip'
import { Container } from '../components/Container'
import { Photo } from '../components/Photo'
import { RetreatCard } from '../components/RetreatCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { RETREATS, SEASONS } from '../data'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { formatDate, type Arrival } from '../shared/dates'
import { NotFound } from './NotFound'

type Load = { state: 'loading' } | { state: 'error' } | { state: 'ready'; arrivals: Arrival[] }

/** Fetches arrival dates from the Worker, with loading, error and retry. */
export function useArrivals(slug: string | undefined) {
  const [load, setLoad] = useState<Load>({ state: 'loading' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!slug) return
    let live = true
    setLoad({ state: 'loading' })
    fetch(`/api/retreats/${slug}/arrivals`)
      .then((r) => (r.ok ? (r.json() as Promise<{ arrivals: Arrival[] }>) : Promise.reject(r.status)))
      .then((j: { arrivals: Arrival[] }) => live && setLoad({ state: 'ready', arrivals: j.arrivals }))
      .catch(() => live && setLoad({ state: 'error' }))
    return () => {
      live = false
    }
  }, [slug, n])
  return { load, retry: () => setN((x) => x + 1) }
}

export function RetreatPage() {
  const { slug } = useParams()
  const retreat = RETREATS.find((r) => r.slug === slug)
  const { money } = useStore()
  const { load, retry } = useArrivals(retreat?.slug)
  const [date, setDate] = useState('')
  useDocumentTitle(retreat?.name ?? 'Trip not found')
  if (!retreat) return <NotFound title="No such trip" body="That trip is not on our calendar. Have a look at what is running this season." />

  const others = RETREATS.filter((r) => r.slug !== retreat.slug).slice(0, 3)
  return (
    <>
      <section className="pt-10 sm:pt-14">
        <Container>
          <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
            <Link to="/retreats" className="text-link inline-flex min-h-10 items-center">
              Trips
            </Link>
            <span aria-hidden> / </span>
            <span aria-current="page">{retreat.name}</span>
          </nav>
          <div className="mt-6 flex flex-col items-center text-center">
            <div className="flex gap-2">
              {retreat.seasons.map((s) => (
                <Chip key={s} tone="moss">
                  {SEASONS.find((x) => x.id === s)?.label}
                </Chip>
              ))}
            </div>
            <h1 className="display mt-5 animate-rise text-[44px] sm:text-[62px]">{retreat.name}</h1>
            <p className="mt-4 max-w-[620px] animate-rise text-[16px] leading-relaxed text-body [animation-delay:80ms]">{retreat.summary}</p>
          </div>
        </Container>
        <div className="mx-auto mt-12 max-w-[1440px] overflow-hidden">
          <Photo name={retreat.image} loading="eager" className="h-[280px] sm:h-[480px]" imgClassName="animate-settle" />
        </div>
      </section>

      <Container className="grid gap-14 py-16 sm:py-20 lg:grid-cols-[1fr_400px] lg:gap-20">
        <div className="flex flex-col gap-14">
          <Reveal>
            <SectionHeading align="left" size="md" title="Highlights" />
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {retreat.highlights.map((h) => (
                <li key={h} className="bg-mist p-5 text-[14px] leading-relaxed text-ink">
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <SectionHeading align="left" size="md" title="Day by day" />
            <Accordion className="mt-6" items={retreat.itinerary.map((d) => ({ meta: d.day, title: d.title, body: d.body }))} />
          </Reveal>
          <Reveal>
            <SectionHeading align="left" size="md" title="What is included" />
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {retreat.includes.map((x) => (
                <li key={x} className="flex items-start gap-3 text-[15px] text-ink">
                  <Check className="mt-0.5 size-4 shrink-0 text-moss" aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <aside className="lg:sticky lg:top-[112px] lg:self-start" aria-labelledby="dates-title">
          <div className="border border-line p-6 sm:p-8">
            <p className="text-[13px] text-muted">From, per person</p>
            <p className="display mt-1 text-[40px] normal-case">{money(retreat.price)}</p>
            <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-line py-4 text-[13px] text-ink">
              <div className="flex flex-col gap-1">
                <dt className="flex items-center gap-1.5 text-muted">
                  <Moon className="size-3.5" aria-hidden />
                  Length
                </dt>
                <dd>{retreat.nights} nights</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="flex items-center gap-1.5 text-muted">
                  <Users className="size-3.5" aria-hidden />
                  Group
                </dt>
                <dd>Up to {retreat.groupMax}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="flex items-center gap-1.5 text-muted">
                  <Gauge className="size-3.5" aria-hidden />
                  Pace
                </dt>
                <dd>{retreat.intensity}</dd>
              </div>
            </dl>
                          <h2 id="dates-title" className="mt-6 text-[14px] font-medium text-ink">
              Choose a start date
            </h2>
            <div className="mt-3">
              {load.state === 'loading' && (
                <div className="grid grid-cols-2 gap-2" aria-busy="true" aria-label="Loading dates">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="skeleton h-14 rounded-[var(--radius-sm)]" />
                  ))}
                </div>
              )}
              {load.state === 'error' && (
                <div role="alert" className="flex flex-col items-start gap-3 bg-danger-soft p-4 text-[14px] text-danger">
                  We could not load dates just now.
                  <Button variant="outline" size="sm" icon={<RefreshCw className="size-4" aria-hidden />} onClick={retry}>
                    Try again
                  </Button>
                </div>
              )}
              {load.state === 'ready' && (
                <div role="radiogroup" aria-labelledby="dates-title" className="grid grid-cols-2 gap-2">
                  {load.arrivals.map((a) => {
                    const full = a.placesLeft === 0
                    const on = date === a.date
                    return (
                      <button
                        key={a.date}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        disabled={full}
                        onClick={() => setDate(a.date)}
                        className={cx(
                          'flex min-h-14 flex-col items-start justify-center rounded-[var(--radius-sm)] border px-3 py-2 text-left transition-colors',
                          on ? 'border-ink bg-ink text-white' : 'border-line text-ink hov:border-ink',
                          full && 'opacity-50',
                        )}
                      >
                        <span className="text-[14px] font-medium">{formatDate(a.date, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                        <span className={cx('text-[12px]', on ? 'text-white/80' : a.quiet ? 'text-moss' : 'text-muted')}>{full ? 'Full' : a.quiet ? `Quiet week, ${a.placesLeft} left` : `${a.placesLeft} places left`}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
            <ButtonLink to={`/book/${retreat.slug}${date ? `?date=${date}` : ''}`} variant="ink" size="lg" chevron className="mt-6 w-full">
              {date ? 'Book this date' : 'Start booking'}
            </ButtonLink>
            <p className="mt-3 text-center text-[12px] text-muted">A 25% advance holds your place. Quiet weeks are 15% less.</p>
          </div>
        </aside>
      </Container>

      <section className="py-20 sm:py-24" aria-labelledby="moments-title">
        <Container>
          <SectionHeading id="moments-title" title="Moments from the road" />
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {(['taxiCab', 'triundSunset', 'monasteryCourtyard'] as const).map((n) => (
              <div key={n} className="overflow-hidden">
                <Photo name={n} alt="" className="aspect-[4/3] w-full" zoom />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20 sm:py-24" aria-labelledby="more-title">
        <Container>
          <SectionHeading id="more-title" title="Other trips" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((r) => (
              <RetreatCard key={r.slug} retreat={r} tone="paper" />
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
