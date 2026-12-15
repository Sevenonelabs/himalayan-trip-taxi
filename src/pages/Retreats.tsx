import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { Field, Select } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { RetreatCard } from '../components/RetreatCard'
import { Reveal } from '../components/Reveal'
import { Segmented } from '../components/Segmented'
import { RETREATS, SEASONS, type Retreat, type Season } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type SeasonFilter = 'all' | Season
type Pace = 'all' | Retreat['intensity']
const SORTS = { recommended: 'Recommended', price: 'Price, lowest first', length: 'Length, shortest first' } as const
type Sort = keyof typeof SORTS

export function Retreats() {
  useDocumentTitle('Trips')
  const [params, setParams] = useSearchParams()
  const season = (SEASONS.some((s) => s.id === params.get('season')) ? params.get('season') : 'all') as SeasonFilter
  const pace = (['Gentle', 'Moderate', 'Active'].includes(params.get('pace') ?? '') ? params.get('pace') : 'all') as Pace
  const sort = ((params.get('sort') ?? 'recommended') in SORTS ? params.get('sort') ?? 'recommended' : 'recommended') as Sort

  const set = (key: string, value: string, fallback: string) => {
    const next = new URLSearchParams(params)
    if (value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const list = RETREATS.filter((r) => (season === 'all' || r.seasons.includes(season)) && (pace === 'all' || r.intensity === pace)).sort((a, b) =>
    sort === 'price' ? a.price - b.price : sort === 'length' ? a.nights - b.nights : 0,
  )

  return (
    <>
      <PageHero eyebrow="Trips" title="Routes for every season" intro="Every trip is run by Abhishek and local guides, for ten travellers at most. The cab, the stays and the permits are always included." image="moonPeak" />
      <Container className="py-14 sm:py-20">
        <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-3">
            <Segmented
              label="Season"
              value={season}
              onChange={(v) => set('season', v, 'all')}
              options={[{ value: 'all' as SeasonFilter, label: 'All seasons' }, ...SEASONS.map((s) => ({ value: s.id as SeasonFilter, label: s.label }))]}
            />
            <Segmented
              label="Pace"
              value={pace}
              onChange={(v) => set('pace', v, 'all')}
              options={(['all', 'Gentle', 'Moderate', 'Active'] as Pace[]).map((p) => ({ value: p, label: p === 'all' ? 'Any pace' : p }))}
            />
          </div>
          <Field label="Sort by" className="w-full sm:w-64">
            <Select value={sort} onChange={(e) => set('sort', e.target.value, 'recommended')}>
              {Object.entries(SORTS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <p className="mt-6 text-[14px] text-muted" aria-live="polite">
          {list.length} {list.length === 1 ? 'trip' : 'trips'}
        </p>
        {list.length ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((r, i) => (
              <Reveal key={r.slug} delay={(i % 3) * 0.06} className="flex">
                <RetreatCard retreat={r} className="w-full" headingLevel="h2" />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-6">
            <EmptyState
              title="No trip matches"
              body="Nothing runs at that pace in that season. Clear the filters, or ask us to plan a private route around your dates."
              action={
                <Button variant="ink" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
                  Clear filters
                </Button>
              }
            />
          </div>
        )}
      </Container>
    </>
  )
}
