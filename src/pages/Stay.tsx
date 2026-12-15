import { BedDouble, Car, ChevronLeft, ChevronRight, Maximize2, Users } from 'lucide-react'
import { useEffect, useState } from 'react'

import { AmenityList } from '../components/AmenityList'
import { ButtonLink, IconButton } from '../components/Button'
import { Chip } from '../components/Chip'
import { Container } from '../components/Container'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { AMENITIES, FLEET, HOME, ROOMS } from '../data'
import { IMAGE_ALT, type PhotoKey } from '../lib/images'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const GALLERY: PhotoKey[] = ['homestay', 'room', 'manali', 'teaGarden', 'monastery', 'naddi', 'valleyRoad', 'chai', 'taxiCab', 'triundSunset', 'monasteryCourtyard', 'kasolCafe']

function Lightbox({ index, onClose, onMove }: { index: number | null; onClose: () => void; onMove: (d: number) => void }) {
  useEffect(() => {
    if (index === null) return
    const on = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [index, onMove])
  const name = index === null ? null : GALLERY[index]
  return (
    <Modal open={index !== null} onClose={onClose} title="Stays gallery" size="lg" hideTitle>
      {name && (
        <figure className="relative bg-ink">
          <Photo key={name} name={name} className="aspect-[3/2] w-full bg-ink" imgClassName="object-contain" />
          <figcaption className="flex items-center justify-between gap-4 bg-paper px-5 py-4 text-[14px] text-body">
            <span>{IMAGE_ALT[name]}</span>
            <span className="flex shrink-0 items-center gap-2">
              <span className="text-muted tabular-nums">
                {(index ?? 0) + 1} / {GALLERY.length}
              </span>
              <IconButton aria-label="Previous photo" onClick={() => onMove(-1)}>
                <ChevronLeft className="size-5" aria-hidden />
              </IconButton>
              <IconButton aria-label="Next photo" onClick={() => onMove(1)}>
                <ChevronRight className="size-5" aria-hidden />
              </IconButton>
            </span>
          </figcaption>
        </figure>
      )}
    </Modal>
  )
}

export function Stay() {
  useDocumentTitle('Taxi and stays')
  const { money } = useStore()
  const [open, setOpen] = useState<number | null>(null)
  const move = (d: number) => setOpen((i) => (i === null ? i : (i + d + GALLERY.length) % GALLERY.length))
  return (
    <>
      <PageHero eyebrow={HOME.property.eyebrow} title="Our cabs and stays" intro={`${HOME.property.body} ${HOME.property.note}`} image="manali" />

      <Container className="py-20 sm:py-28">
        <SectionHeading title="Where you sleep" intro="Rooms and cottages we book ourselves. Every one has hot water, a heater and a mountain view." />
        <div className="mt-14 flex flex-col gap-16">
          {ROOMS.map((r, i) => (
            <Reveal key={r.id} className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <Photo name={r.image} className="aspect-[4/3] w-full" />
              <div className="flex flex-col items-start gap-4">
                <h3 className="display text-[34px] sm:text-[42px]">{r.name}</h3>
                <p className="max-w-[460px] text-[15px] leading-relaxed text-body">{r.summary}</p>
                <ul className="flex flex-wrap gap-2">
                  <li>
                    <Chip icon={<Maximize2 className="size-3.5" aria-hidden />}>{r.size}</Chip>
                  </li>
                  <li>
                    <Chip icon={<Users className="size-3.5" aria-hidden />}>Sleeps {r.sleeps}</Chip>
                  </li>
                  <li>
                    <Chip icon={<BedDouble className="size-3.5" aria-hidden />}>{r.bed}</Chip>
                  </li>
                </ul>
                <p className="text-[14px] text-ink">{r.supplement ? `${money(r.supplement)} per guest per night on top of any trip` : 'Included in every trip price'}</p>
                <ButtonLink to="/book" variant="outline" size="sm" chevron className="mt-2">
                  Book with this room
                </ButtonLink>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <section className="bg-mist py-20 sm:py-24" aria-labelledby="fleet-title">
        <Container>
          <SectionHeading id="fleet-title" title="Our cabs" intro="All rates include fuel, tolls, parking and the driver’s food and stay. The minimum is 250 km per day on outstation trips." />
          <div className="mb-10 overflow-hidden">
            <Photo name="taxiCab" alt="" className="h-[260px] sm:h-[360px]" />
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {FLEET.map((c) => (
              <li key={c.name} className="flex flex-col gap-3 bg-paper p-6">
                <h3 className="display text-[26px]">{c.name}</h3>
                <p className="text-[14px] text-body">{c.seats}</p>
                <p className="text-[14px] text-body">{c.bags}</p>
                <p className="text-[13px] text-muted">{c.note}</p>
                <p className="mt-auto text-[15px] font-semibold text-ink">{money(c.rate)} per km</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex justify-center">
            <ButtonLink to="/contact" variant="ink" size="sm" chevron>
              Ask for a taxi quote
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24" aria-labelledby="amen-title">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="flex flex-col items-start gap-6">
            <SectionHeading id="amen-title" align="left" title={HOME.property.amenitiesTitle} intro="Our own cabs, hill drivers and the small things that make a long road day easier." />
            <Chip tone="light" icon={<Car className="size-3.5" aria-hidden />}>
              {HOME.property.chip}
            </Chip>
          </div>
          <AmenityList items={AMENITIES} />
        </Container>
      </section>

      <Container className="py-20 sm:py-28">
        <SectionHeading title="Gallery" intro="Open any photo to see it larger. Use the arrow keys to move between them." />
        <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {GALLERY.map((g, i) => (
            <li key={g} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
              <button type="button" onClick={() => setOpen(i)} className="group block size-full" aria-label={`Open photo: ${IMAGE_ALT[g]}`} aria-haspopup="dialog">
                <Photo name={g} alt="" zoom className="aspect-square size-full" />
              </button>
            </li>
          ))}
        </ul>
      </Container>
      <Lightbox index={open} onClose={() => setOpen(null)} onMove={move} />
    </>
  )
}
