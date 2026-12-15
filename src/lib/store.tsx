import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { CURRENCIES, type CurrencyCode } from '../data'
import type { BookingInput } from '../shared/validation'

// Everything the site remembers lives in localStorage under these keys: the
// bookings this browser has made, the chosen currency and a booking draft.
export const KEYS = { bookings: 'himalayan.bookings.v1', currency: 'himalayan.currency.v1', draft: 'himalayan.draft.v1' }

export type Booking = Omit<BookingInput, 'terms'> & {
  reference: string
  /** Indian rupees. */
  total: number
  deposit: number
  createdAt: string
  status: 'Requested' | 'Cancelled'
}

export function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function write(key: string, value: unknown) {
  try {
    if (value === undefined) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full or blocked: the session still works in memory */
  }
}

type Store = {
  bookings: Booking[]
  addBooking: (b: Booking) => void
  cancelBooking: (reference: string) => void
  currency: CurrencyCode
  setCurrency: (c: CurrencyCode) => void
  /** Formats a rupee amount in the chosen currency. */
  money: (inr: number) => string
}

const Ctx = createContext<Store | null>(null)

export function formatMoney(inr: number, code: CurrencyCode) {
  const c = CURRENCIES.find((x) => x.code === code) ?? CURRENCIES[0]
  const v = Math.round(inr * c.rate)
  return c.symbol + v.toLocaleString('en-GB')
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(() => read(KEYS.bookings, []))
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    const c = read<string>(KEYS.currency, 'INR')
    return CURRENCIES.some((x) => x.code === c) ? (c as CurrencyCode) : 'INR'
  })

  useEffect(() => write(KEYS.bookings, bookings), [bookings])
  useEffect(() => write(KEYS.currency, currency), [currency])

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEYS.bookings) setBookings(read(KEYS.bookings, []))
      if (e.key === KEYS.currency) setCurrencyState(read(KEYS.currency, 'INR'))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const addBooking = useCallback((b: Booking) => setBookings((list) => [b, ...list]), [])
  const cancelBooking = useCallback(
    (reference: string) => setBookings((list) => list.map((b) => (b.reference === reference ? { ...b, status: 'Cancelled' } : b))),
    [],
  )

  const value = useMemo<Store>(
    () => ({ bookings, addBooking, cancelBooking, currency, setCurrency: setCurrencyState, money: (inr) => formatMoney(inr, currency) }),
    [bookings, addBooking, cancelBooking, currency],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
