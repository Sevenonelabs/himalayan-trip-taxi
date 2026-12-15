import { CalendarDays, Users } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { Button, ButtonLink } from '../components/Button'
import { Chip } from '../components/Chip'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { useToast } from '../components/Toast'
import { RETREATS, ROOMS } from '../data'
import { useStore, type Booking } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { addDays, formatDate } from '../shared/dates'

export function Trips() {
  useDocumentTitle('My trips')
  const { bookings, cancelBooking, money } = useStore()
  const [cancel, setCancel] = useState<Booking | null>(null)
  const toast = useToast()

  return (
    <>
      <PageHero eyebrow="My trips" title="Your trips" intro="Trip requests made in this browser. Abhishek confirms each one by email within a day." image="sunset" />
      <Container narrow className="py-14 sm:py-20">
        {bookings.length === 0 ? (
          <EmptyState title="No trips yet" body="When you request a trip it will appear here, with your reference and dates." action={<ButtonLink to="/retreats" variant="ink" chevron>Browse trips</ButtonLink>} />
        ) : (
          <ul className="flex flex-col gap-5">
            {bookings.map((b) => {
              const r = RETREATS.find((x) => x.slug === b.retreat)
              if (!r) return null
              const cancelled = b.status === 'Cancelled'
              return (
                <li key={b.reference} className={`grid gap-0 bg-mist sm:grid-cols-[240px_1fr] ${cancelled ? 'opacity-70' : ''}`}>
                  <Photo name={r.image} alt="" className="aspect-[16/9] sm:aspect-auto sm:h-full" />
                  <div className="flex flex-col gap-3 p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <Chip tone={cancelled ? 'danger' : 'moss'}>{b.status}</Chip>
                      <span className="text-[13px] text-muted">Reference {b.reference}</span>
                    </div>
                    <h2 className="display text-[28px]">
                      <Link to={`/retreats/${r.slug}`} className="hov:text-moss">
                        {r.name}
                      </Link>
                    </h2>
                    <p className="flex flex-wrap gap-x-5 gap-y-1 text-[14px] text-ink">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="size-4" aria-hidden />
                        {formatDate(b.date, { day: 'numeric', month: 'short' })} to {formatDate(addDays(b.date, r.nights))}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="size-4" aria-hidden />
                        {b.guests} {b.guests === 1 ? 'guest' : 'guests'}, {ROOMS.find((x) => x.id === b.room)?.name.toLowerCase()}
                      </span>
                    </p>
                    <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-2">
                      <p className="text-[14px] text-body">
                        Total <span className="font-semibold text-ink">{money(b.total)}</span>, deposit {money(b.deposit)}
                      </p>
                      {!cancelled && (
                        <Button variant="outline" size="sm" onClick={() => setCancel(b)}>
                          Cancel request
                        </Button>
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </Container>
      <Modal open={!!cancel} onClose={() => setCancel(null)} title="Cancel this request?" description={cancel ? `Reference ${cancel.reference}. No advance has been taken yet, so nothing is charged.` : undefined}>
        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="ghost" onClick={() => setCancel(null)} data-autofocus>
            Keep it
          </Button>
          <Button
            variant="ink"
            onClick={() => {
              if (cancel) cancelBooking(cancel.reference)
              toast('Your request is cancelled.')
              setCancel(null)
            }}
          >
            Cancel request
          </Button>
        </div>
      </Modal>
    </>
  )
}
