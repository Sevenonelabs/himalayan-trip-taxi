// Validation shared by the forms (instant feedback) and the Worker (the
// authority). Each validator returns a map of field -> message; empty = valid.
import { ADD_ONS, CONTACT_TOPICS, RETREATS, ROOMS, type Retreat } from '../data.js'
import { arrivalsFor, QUIET_DISCOUNT } from './dates.js'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\d\s-]{7,20}$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const int = (v: unknown) => (typeof v === 'number' && Number.isInteger(v) ? v : Number.NaN)

export const MAX_GUESTS = 12

export type BookingInput = {
  retreat: string
  date: string
  guests: number
  room: (typeof ROOMS)[number]['id']
  addOns: string[]
  name: string
  email: string
  phone: string
  diet: string
  notes: string
  terms: boolean
}

/** Step 0: retreat, date, guests and room. Step 1: extras. Step 2: guest details and terms. */
export function validateBookingStep(step: number, input: Record<string, unknown>, today = new Date()): FieldErrors {
  const errors: FieldErrors = {}
  if (step === 0) {
    const retreat = RETREATS.find((r) => r.slug === str(input.retreat))
    if (!retreat) errors.retreat = 'Choose a trip.'
    const guests = int(input.guests)
    const room = ROOMS.find((r) => r.id === input.room)
    if (!room) errors.room = 'Choose where you stay.'
    if (!(guests >= 1)) errors.guests = 'At least one traveller must come.'
    else if (guests > MAX_GUESTS) errors.guests = `We take ${MAX_GUESTS} travellers at most on one trip.`
    else if (room && room.id !== 'cottage' && guests > room.sleeps * 4) errors.guests = 'For a group this size, take the private cottage.'
    if (retreat) {
      const date = str(input.date)
      const arrival = arrivalsFor(retreat, today).find((a) => a.date === date)
      if (!date) errors.date = 'Choose a start date.'
      else if (!arrival) errors.date = 'That date is no longer available. Choose another.'
      else if (arrival.placesLeft === 0) errors.date = 'That date is full. Choose another.'
      else if (!errors.guests && room?.id !== 'cottage' && guests > arrival.placesLeft)
        errors.guests = `Only ${arrival.placesLeft} ${arrival.placesLeft === 1 ? 'place is' : 'places are'} left on this date.`
    }
  }
  if (step === 1) {
    const addOns = Array.isArray(input.addOns) ? input.addOns : []
    if (!addOns.every((a) => ADD_ONS.some((o) => o.id === a))) errors.addOns = 'Remove the unknown extra.'
  }
  if (step === 2) {
    const name = str(input.name)
    if (name.length < 2) errors.name = 'Enter the lead traveller’s full name.'
    else if (name.length > 120) errors.name = 'Keep the name under 120 characters.'
    if (!EMAIL.test(str(input.email))) errors.email = 'Enter a valid email address.'
    if (!PHONE.test(str(input.phone))) errors.phone = 'Enter a phone number with country code.'
    if (str(input.notes).length > 1000) errors.notes = 'Keep notes under 1,000 characters.'
    if (input.terms !== true) errors.terms = 'Accept the booking conditions to continue.'
  }
  return errors
}

export function validateBooking(input: Record<string, unknown>, today = new Date()): FieldErrors {
  return { ...validateBookingStep(2, input, today), ...validateBookingStep(1, input, today), ...validateBookingStep(0, input, today) }
}

/** Prices in Indian rupees. Quiet weeks take QUIET_DISCOUNT off the stay. */
export function quote(retreat: Retreat, input: { guests: number; room: string; addOns: string[]; quiet?: boolean }) {
  const room = ROOMS.find((r) => r.id === input.room) ?? ROOMS[0]
  const guests = Math.max(1, input.guests || 1)
  const stay = retreat.price * guests
  const supplement = room.supplement * retreat.nights * guests
  const discount = input.quiet ? Math.round((stay + supplement) * QUIET_DISCOUNT) : 0
  const per: Record<string, number> = { booking: 1, guest: guests, 'guest per night': guests * retreat.nights }
  const extras = ADD_ONS.filter((a) => input.addOns.includes(a.id)).map((a) => ({
    id: a.id,
    name: a.name,
    total: a.price * (per[a.per] ?? guests),
  }))
  const total = stay + supplement - discount + extras.reduce((s, e) => s + e.total, 0)
  return { stay, supplement, discount, extras, total, deposit: Math.round(total * 0.25) }
}

export function validateEnquiry(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (str(input.name).length < 2) errors.name = 'Enter your full name.'
  if (!EMAIL.test(str(input.email))) errors.email = 'Enter a valid email address.'
  if (!CONTACT_TOPICS.includes(str(input.topic) as (typeof CONTACT_TOPICS)[number])) errors.topic = 'Choose what your message is about.'
  const guests = input.guests
  if (guests !== undefined && guests !== null && guests !== '' && !(int(guests) >= 1 && int(guests) <= 40)) errors.guests = 'Enter between 1 and 40 guests.'
  const month = str(input.month)
  if (month && !/^\d{4}-\d{2}$/.test(month)) errors.month = 'Choose a month.'
  const message = str(input.message)
  if (message.length < 10) errors.message = 'Tell us a little more (at least 10 characters).'
  else if (message.length > 2000) errors.message = 'Keep your message under 2,000 characters.'
  return errors
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'Enter a valid email address.' }
}
