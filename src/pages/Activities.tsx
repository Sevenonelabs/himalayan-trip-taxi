import { useState } from 'react'
import { useSearchParams } from 'react-router'

import { ActivityCard } from '../components/ActivityCard'
import { ActivityDialog } from '../components/ActivityDialog'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Segmented } from '../components/Segmented'
import { ACTIVITIES, SEASONS, type Activity, type Season } from '../data'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const SEASON_MONTHS: Record<Season, number[]> = { summer: [3, 4, 5], monsoon: [6, 7, 8], winter: [9, 10, 11, 0, 1, 2] }

export function ActivitiesPage() {
  useDocumentTitle('Things to do')
  const [params, setParams] = useSearchParams()
  const season = (SEASONS.some((s) => s.id === params.get('season')) ? params.get('season') : 'all') as 'all' | Season
  const [onlyIncluded, setOnlyIncluded] = useState(false)
  const [open, setOpen] = useState<Activity | null>(null)
  const list = ACTIVITIES.filter((a) => (season === 'all' || a.season === season) && (!onlyIncluded || a.included))
  const now = new Date().getMonth()

  return (
    <>
      <PageHero eyebrow="Things to do" title="Days in the hills" intro="Most of what you see here is included in a trip. The rest we book for you on the day, with a guide who knows the route." image="viewpoint" />
      <Container className="py-14 sm:py-20">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Segmented
            label="Season"
            value={season}
            onChange={(v) => setParams(v === 'all' ? {} : { season: v }, { replace: true })}
            options={[{ value: 'all' as const, label: 'All', count: ACTIVITIES.length }, ...SEASONS.map((s) => ({ value: s.id, label: s.label, count: ACTIVITIES.filter((a) => a.season === s.id).length }))]}
          />
          <button
            type="button"
            aria-pressed={onlyIncluded}
            onClick={() => setOnlyIncluded((v) => !v)}
            className={cx(
              'round inline-flex min-h-10 items-center rounded-full border px-4 text-[13px] font-medium transition-colors',
              onlyIncluded ? 'border-ink bg-ink text-white' : 'border-line-strong bg-white text-body hov:border-ink hov:text-ink',
            )}
          >
            Included in trips only
          </button>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 0.06}>
              <ActivityCard activity={a} onOpen={setOpen} />
            </Reveal>
          ))}
        </div>
      </Container>

      <div className="mx-auto max-w-[1440px] overflow-hidden">
        <Photo name="forestRoad" alt="" className="h-[220px] sm:h-[320px]" />
      </div>

      <section className="bg-mist py-20 sm:py-24" aria-labelledby="cal-title">
        <Container>
          <SectionHeading id="cal-title" title="When to come" intro="Snow closes the high passes from November to May. The monsoon brings green valleys and road delays. Spring and autumn are the safest months for a long route." />
          <div className="relative mt-12 overflow-x-auto" tabIndex={0} role="region" aria-label="Seasons by month, scrolls sideways">
            <table className="w-full min-w-[720px] border-collapse text-[13px]">
              <caption className="sr-only">Seasons by month</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-40 py-2 text-left font-medium text-muted">
                    Season
                  </th>
                  {MONTHS.map((m, i) => (
                    <th key={m} scope="col" className={cx('py-2 text-center font-medium', i === now ? 'text-moss' : 'text-muted')}>
                      {m}
                      {i === now && <span className="sr-only"> (this month)</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SEASONS.map((s) => (
                  <tr key={s.id} className="border-t border-line-strong/60">
                    <th scope="row" className="py-4 text-left font-medium text-ink">
                      {s.label}
                      <span className="block text-[12px] font-normal text-muted">{s.months}</span>
                    </th>
                    {MONTHS.map((m, i) => (
                      <td key={m} className="px-0.5 py-4">
                        <span className={cx('round block h-2.5 rounded-full', SEASON_MONTHS[s.id].includes(i) ? 'bg-pine' : 'bg-mist-2')} />
                        <span className="sr-only">{SEASON_MONTHS[s.id].includes(i) ? 'Open' : 'Closed'}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>
      <ActivityDialog activity={open} onClose={() => setOpen(null)} />
    </>
  )
}
