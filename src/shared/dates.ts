// Arrival dates are computed from today so the demo never shows a stale
// calendar. The booking form and the Worker share this, so a date the Worker
// accepts is always one the page offered.
import type { Retreat } from '../data'

export type Arrival = {
  /** ISO date, YYYY-MM-DD. */
  date: string
  placesLeft: number
  /** Shoulder weeks are cheaper; see the journal planning guide. */
  quiet: boolean
}

const DAY = 86_400_000
const iso = (d: Date) => d.toISOString().slice(0, 10)

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

export const QUIET_DISCOUNT = 0.15

export function arrivalsFor(retreat: Pick<Retreat, 'slug' | 'groupMax' | 'arrivals'>, today = new Date(), count = 8): Arrival[] {
  const start = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) + 10 * DAY
  const out: Arrival[] = []
  const { weekday, every, months } = retreat.arrivals
  let t = start + ((weekday - new Date(start).getUTCDay() + 7) % 7) * DAY
  for (let guard = 0; out.length < count && guard < 120; guard++, t += every * DAY) {
    const d = new Date(t)
    if (!months.includes(d.getUTCMonth())) continue
    const date = iso(d)
    const h = hash(retreat.slug + date)
    const placesLeft = h % 6 === 2 ? 0 : 1 + (h % retreat.groupMax)
    const m = d.getUTCMonth()
    const dayOfMonth = d.getUTCDate()
    // First and last weeks of a retreat's season run quieter and cheaper.
    const quiet = (m === months[0] && dayOfMonth <= 14) || (m === months[months.length - 1] && dayOfMonth >= 15)
    out.push({ date, placesLeft, quiet })
  }
  return out
}

export function formatDate(date: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) {
  return new Date(date + 'T12:00:00Z').toLocaleDateString('en-GB', { timeZone: 'UTC', ...opts })
}

export function addDays(date: string, days: number) {
  return iso(new Date(new Date(date + 'T00:00:00Z').getTime() + days * DAY))
}
