import { Hono } from 'hono'

import { RETREATS } from '../data.js'
import { arrivalsFor } from '../shared/dates.js'
import { quote, validateBooking, validateEnquiry, validateSubscribe, type FieldErrors } from '../shared/validation.js'

// The Worker in front of the static site. The form routes validate input and
// return a reference; connect them to email, a booking system or a D1 table to
// keep the requests. Everything else falls through to the built assets.
type Env = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Env }>()

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) => Response.json({ error: 'Please check the highlighted fields.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Send a JSON object.' }, { status: 400 })

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/retreats/:slug/arrivals', (c) => {
  const retreat = RETREATS.find((r) => r.slug === c.req.param('slug'))
  if (!retreat) return c.json({ error: 'Trip not found' }, 404)
  return c.json({ arrivals: arrivalsFor(retreat) })
})

app.post('/api/bookings', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateBooking(body)
  if (Object.keys(errors).length) return invalid(errors)
  const retreat = RETREATS.find((r) => r.slug === body.retreat)!
  const arrival = arrivalsFor(retreat).find((a) => a.date === body.date)!
  const q = quote(retreat, {
    guests: body.guests as number,
    room: body.room as string,
    addOns: (body.addOns as string[]) ?? [],
    quiet: arrival.quiet,
  })
  return c.json({ ok: true, reference: reference('HT'), total: q.total, deposit: q.deposit }, 201)
})

app.post('/api/enquiries', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateEnquiry(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('EQ') }, 201)
})

app.post('/api/subscribe', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
