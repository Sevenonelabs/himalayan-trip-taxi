import { ArrowDown, ArrowUpRight, Calendar, Car, ChevronLeft, ChevronRight, MapPin, Phone, ShieldCheck, Star } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { ActivityCard } from '../components/ActivityCard'
import { ActivityDialog } from '../components/ActivityDialog'
import { AmenityList } from '../components/AmenityList'
import { ButtonLink, IconButton } from '../components/Button'
import { Chip } from '../components/Chip'
import { Container } from '../components/Container'
import { Photo } from '../components/Photo'
import { Polaroid } from '../components/Polaroid'
import { RetreatCard } from '../components/RetreatCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Segmented } from '../components/Segmented'
import { Testimonials } from '../components/Testimonials'
import { ACTIVITIES, AMENITIES, BRAND, HOME, RETREATS, SEASONS, type Activity, type Season } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const ease = [0.22, 1, 0.36, 1] as const

const TAXI_ROUTES = [
  { route: 'Chandigarh → Dharamshala', meta: '4.5 hrs · Airport & rail pickup' },
  { route: 'Pathankot → McLeodganj', meta: '2.5 hrs · Direct cab' },
  { route: 'Delhi → Manali / Kasol', meta: 'Overnight · Innova Crysta' },
  { route: 'Dharamshala → Spiti Circuit', meta: '7–9 days · Local hill driver' },
] as const

const FLEET = ['Innova Crysta', 'Maruti Ertiga', 'Tempo Traveller'] as const

const SEASON_NOTES = [
  { label: 'Summer', months: 'Apr – Jun', note: 'Clear passes & Triund' },
  { label: 'Monsoon', months: 'Jul – Sep', note: 'Green valleys & monasteries' },
  { label: 'Winter', months: 'Oct – Mar', note: 'Snow at Solang & Atal Tunnel' },
] as const

const GALLERY_SCENES = [
  { name: 'monasteryCourtyard', label: 'McLeodganj Monastery', span: 'sm:col-span-2 lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto lg:h-full' },
  { name: 'naddi', label: 'Naddi Sunset Point', span: 'aspect-[4/3]' },
  { name: 'indrahar', label: 'Indrahar Pass', span: 'aspect-[4/3]' },
  { name: 'teaGarden', label: 'Palampur Tea Gardens', span: 'aspect-[4/3]' },
  { name: 'atalTunnel', label: 'Atal Tunnel & Sissu', span: 'aspect-[4/3]' },
] as const

function Hero() {
  return (
    <section className="relative isolate flex min-h-[640px] flex-col justify-between overflow-hidden lg:min-h-[calc(100svh-88px)] lg:max-h-[900px]">
      <Photo name="hero" alt="Dhauladhar mountain range rising above the green Kangra valley" loading="eager" fetchPriority="high" className="absolute inset-0 -z-10" imgClassName="animate-settle object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-scrim/55 via-scrim/30 to-scrim/85" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-scrim/65 via-scrim/25 to-transparent" aria-hidden />

      <Container className="flex flex-1 items-center py-14 sm:py-16 lg:py-20">
        <div className="grid w-full items-end gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="round inline-flex items-center gap-2 rounded-full border border-white/25 bg-scrim/45 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.12em] text-snow uppercase backdrop-blur-md"
            >
              <MapPin className="size-3.5 text-moss-soft" aria-hidden />
              <span>Dharamshala · Kangra Valley · Est. 2013</span>
            </motion.div>

            <h1 className="display mt-6 text-[42px] leading-[0.95] tracking-[-0.015em] text-white sm:text-[60px] lg:text-[70px]">
              {HOME.heroTitle.map((line, i) => (
                <motion.span key={line} className="block" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.08 + i * 0.1, ease }}>
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42, ease }}
              className="mt-5 max-w-[520px] text-[15px] leading-relaxed text-snow/90 sm:text-[17px]"
            >
              Private hill cabs, guided treks and small-group circuits across Himachal — run by Abhishek Kumar and a local team.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.54, ease }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <ButtonLink to="/retreats" variant="light" size="md" chevron className="on-dark px-6">
                {HOME.heroCta}
              </ButtonLink>
              <ButtonLink to="/book" variant="pine" size="md" className="on-dark border border-white/25 px-6">
                Book a taxi
              </ButtonLink>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.64, ease }}
              className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 rounded-[var(--radius-sm)] border border-white/15 bg-scrim/45 px-4 py-2.5 text-snow backdrop-blur-md lg:justify-start"
            >
              <span className="text-[13px] font-medium text-snow/85">
                Proprietor: <strong className="font-semibold text-white">{BRAND.owner}</strong>
              </span>
              <span className="hidden text-white/30 sm:inline" aria-hidden>·</span>
              <a
                href={`tel:${BRAND.phone.replace(/\s/g, '')}`}
                className="on-dark inline-flex items-center gap-2 text-[18px] font-semibold text-white transition-colors hover:text-moss-soft sm:text-[20px]"
              >
                <Phone className="size-4 shrink-0 text-moss-soft" aria-hidden />
                <span>{BRAND.phone}</span>
              </a>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease }}
            aria-label="Popular taxi routes"
            className="hidden rounded-[var(--radius-md)] border border-white/18 bg-scrim/60 p-6 text-snow shadow-lift backdrop-blur-md lg:block"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
              <div>
                <p className="text-[11px] font-medium tracking-[0.12em] text-snow/65 uppercase">Private hill cabs</p>
                <h2 className="display mt-1 text-[22px] text-white">Popular pickups</h2>
              </div>
              <span className="round inline-flex items-center gap-1.5 rounded-full bg-moss/90 px-2.5 py-1 text-[11px] font-medium text-white">
                <Car className="size-3.5" aria-hidden />
                24×7
              </span>
            </div>

            <ul className="mt-2 divide-y divide-white/12">
              {TAXI_ROUTES.map((item) => (
                <li key={item.route}>
                  <Link
                    to="/book"
                    className="on-dark group flex items-center justify-between gap-4 py-3 transition-colors hover:text-white"
                  >
                    <div>
                      <p className="text-[14px] font-medium text-white">{item.route}</p>
                      <p className="mt-0.5 text-[12px] text-snow/65">{item.meta}</p>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-snow/55 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-3.5 text-[12px] text-snow/75">
              <span>Fixed transparent fares</span>
              <Link to="/stay" className="on-dark font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                See fleet &amp; stays
              </Link>
            </div>
          </motion.aside>
        </div>
      </Container>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.65, ease }}
        className="border-t border-white/15 bg-scrim/55 backdrop-blur-md"
      >
        <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4 text-snow">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[13px]">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white">4.9 ★</span>
              <span className="text-snow/80">3,200+ travellers driven</span>
            </div>
            <div className="hidden h-3.5 w-px bg-white/20 sm:block" aria-hidden />
            <div className="hidden items-center gap-2 sm:flex">
              <span className="font-medium text-white">Own fleet</span>
              <span className="text-snow/80">Innova Crysta, Ertiga &amp; Tempo</span>
            </div>
            <div className="hidden h-3.5 w-px bg-white/20 md:block" aria-hidden />
            <div className="hidden items-center gap-2 md:flex">
              <span className="font-medium text-white">24×7 pickups</span>
              <span className="text-snow/80">Chandigarh, Delhi &amp; Pathankot</span>
            </div>
          </div>
          <a
            href="#activities-title"
            className="on-dark inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.06em] text-snow/90 uppercase transition-colors hover:text-white"
          >
            <span>Explore</span>
            <ArrowDown className="size-3.5" aria-hidden />
          </a>
        </Container>
      </motion.div>
    </section>
  )
}

function Activities() {
  const [season, setSeason] = useState<Season>('summer')
  const [open, setOpen] = useState<Activity | null>(null)
  const track = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const list = ACTIVITIES.filter((a) => a.season === season)
  const activeSeason = SEASONS.find((s) => s.id === season)

  const update = () => {
    const el = track.current
    if (!el) return
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }
  useEffect(() => {
    track.current?.scrollTo({ left: 0 })
    update()
  }, [season])
  const scroll = (d: number) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('article')?.getBoundingClientRect().width ?? 360
    el.scrollBy({ left: d * (card + 16), behavior: 'smooth' })
  }

  return (
    <section className="py-20 sm:py-28" aria-labelledby="activities-title">
      <Container>
        <Reveal>
          <SectionHeading id="activities-title" eyebrow="Seasonal guide" title={HOME.activitiesTitle} intro={HOME.activitiesIntro} />
        </Reveal>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Segmented
              label="Season"
              value={season}
              onChange={setSeason}
              options={SEASONS.map((s) => ({ value: s.id, label: s.label, count: ACTIVITIES.filter((a) => a.season === s.id).length }))}
            />
            {activeSeason && (
              <span className="hidden items-center gap-1.5 text-[13px] text-muted sm:inline-flex">
                <Calendar className="size-3.5 text-moss" aria-hidden />
                {activeSeason.months}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Link to="/activities" className="text-link mr-3 inline-flex min-h-10 items-center text-[14px] font-medium">
              All things to do
            </Link>
            <IconButton aria-label="Previous activities" onClick={() => scroll(-1)} disabled={edge.start}>
              <ChevronLeft className="size-5" aria-hidden />
            </IconButton>
            <IconButton aria-label="Next activities" onClick={() => scroll(1)} disabled={edge.end}>
              <ChevronRight className="size-5" aria-hidden />
            </IconButton>
          </div>
        </div>
      </Container>
      <div
        ref={track}
        onScroll={update}
        className="scrollbar-none mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 sm:scroll-px-8 sm:px-8 lg:scroll-px-[max(80px,calc((100vw-1280px)/2))] lg:px-[max(80px,calc((100vw-1280px)/2))]"
      >
        {list.map((a, i) => (
          <motion.div key={a.slug} className="w-[78vw] max-w-[364px] shrink-0 snap-start" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.06, ease }}>
            <ActivityCard activity={a} onOpen={setOpen} />
          </motion.div>
        ))}
        <div className="w-px shrink-0" aria-hidden />
      </div>
      <ActivityDialog activity={open} onClose={() => setOpen(null)} />
    </section>
  )
}

function SeasonStory() {
  return (
    <section className="pb-24 sm:pb-32" aria-labelledby="season-title">
      <Container>
        <Reveal>
          <SectionHeading id="season-title" eyebrow="When to visit" title={HOME.seasonTitle} intro={HOME.seasonBody} className="max-w-[820px]" />
        </Reveal>
        <Reveal className="relative mx-auto mt-14 max-w-[1104px] lg:mt-24">
          <div className="rounded-[var(--radius-sm)] border border-line bg-mist px-6 py-10 sm:px-14 sm:py-14 lg:min-h-[380px] lg:pr-[470px]">
            <h3 className="display text-[26px] leading-[1.02] sm:text-[30px]">{HOME.pto.title}</h3>
            <p className="mt-6 max-w-[560px] text-[14px] leading-[1.7] text-body">{HOME.pto.body}</p>
            <div className="mt-7 grid gap-3 border-t border-line pt-6 sm:grid-cols-3">
              {SEASON_NOTES.map((s) => (
                <div key={s.label}>
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-moss uppercase">{s.months}</p>
                  <p className="mt-0.5 text-[13px] font-medium text-ink">{s.label}</p>
                  <p className="mt-0.5 text-[12px] text-muted">{s.note}</p>
                </div>
              ))}
            </div>
            <Link to={`/journal/${HOME.pto.slug}`} className="text-link mt-6 inline-flex min-h-10 items-center gap-1 text-[14px] font-medium">
              {HOME.pto.link}
            </Link>
          </div>
          <div className="relative mx-auto -mt-6 grid max-w-[420px] grid-cols-2 gap-4 px-6 lg:absolute lg:top-[-92px] lg:right-[-56px] lg:mt-0 lg:block lg:h-[480px] lg:w-[540px] lg:max-w-none lg:px-0">
            <Polaroid name="chai" tilt={7} caption="Masala chai, Triund trail" className="lg:absolute lg:top-0 lg:right-[32px] lg:w-[250px]" />
            <Polaroid name="viewpoint" tilt={-2} caption="Dhauladhar at dawn" className="lg:absolute lg:top-[104px] lg:left-[28px] lg:w-[285px]" />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function Property() {
  const p = HOME.property
  return (
    <section className="pb-24 sm:pb-32" aria-labelledby="property-title">
      <Container>
        <Reveal>
          <SectionHeading
            id="property-title"
            eyebrow={p.eyebrow}
            title={p.title}
            className="max-w-[760px]"
            intro={
              <>
                <p>{p.body}</p>
                <p className="mt-4">{p.note}</p>
              </>
            }
          />
        </Reveal>
        <Reveal className="mx-auto mt-14 grid max-w-[1104px] overflow-hidden rounded-[var(--radius-sm)] border border-line lg:grid-cols-[440px_1fr]">
          <div className="flex flex-col justify-between gap-8 bg-mist p-8 sm:p-12">
            <div>
              <div className="flex flex-wrap gap-1.5">
                {FLEET.map((car) => (
                  <span key={car} className="round inline-flex items-center rounded-full border border-line-strong/80 bg-paper px-3 py-1 text-[11px] font-medium text-ink">
                    {car}
                  </span>
                ))}
              </div>
              <h3 className="display mt-6 text-[26px] leading-[1.02] sm:text-[30px]">{p.amenitiesTitle}</h3>
            </div>
            <div>
              <AmenityList items={AMENITIES} />
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink to="/stay" variant="ink" size="sm" chevron>
                  {p.cta}
                </ButtonLink>
                <ButtonLink to="/book" variant="outline" size="sm">
                  Book a cab
                </ButtonLink>
              </div>
            </div>
          </div>
          <div className="relative min-h-[400px] bg-mist-2">
            <Photo name="valleyRoad" className="absolute inset-0" />
            <Chip tone="light" className="absolute top-4 left-4" icon={<Car className="size-3.5" aria-hidden />}>
              {p.chip}
            </Chip>
            <div className="hidden w-[220px] overflow-hidden rounded-[var(--radius-sm)] border-4 border-paper shadow-polaroid sm:block sm:absolute sm:right-5 sm:bottom-5">
              <Photo name="taxiCab" className="aspect-[4/3] w-full" />
              <p className="bg-paper px-3 py-2 text-[11px] font-medium text-ink">White Innova · Kangra &amp; Spiti</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function Retreats() {
  return (
    <section className="bg-paper pb-24 sm:pb-32" aria-labelledby="retreats-title">
      <Container>
        <Reveal>
          <SectionHeading id="retreats-title" eyebrow="Trips" title={HOME.retreatsTitle} intro={HOME.retreatsIntro} />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {RETREATS.slice(0, 3).map((r, i) => (
            <Reveal key={r.slug} delay={i * 0.08} className="flex">
              <RetreatCard retreat={r} className="w-full" />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <ButtonLink to="/retreats" variant="outline" chevron>
            All {RETREATS.length} trips
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}

function HimalayanScenes() {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="scenes-title">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Across Himachal</p>
              <h2 id="scenes-title" className="display mt-2 text-[32px] text-ink sm:text-[42px]">
                Scenes along the road
              </h2>
            </div>
            <Link to="/journal" className="text-link inline-flex min-h-10 items-center text-[14px] font-medium">
              Read travel notes
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {GALLERY_SCENES.map((scene) => (
            <div key={scene.name} className={`group relative overflow-hidden rounded-[var(--radius-sm)] bg-mist ${scene.span}`}>
              <Photo name={scene.name} alt="" className="h-full w-full" zoom />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-scrim/65 to-transparent" aria-hidden />
              <span className="absolute bottom-3 left-3 text-[12px] font-medium tracking-[0.02em] text-snow">
                {scene.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Closing() {
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="cta-title">
      <Photo name="sunset" alt="" className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-scrim/85 via-scrim/55 to-scrim/30" aria-hidden />
      <Container className="flex min-h-[540px] flex-col items-center justify-center py-24 text-center">
        <Reveal>
          <p className="text-[11px] font-medium tracking-[0.14em] text-snow/75 uppercase">Plan with Abhishek</p>
          <h2 id="cta-title" className="display mt-3 text-[40px] text-white sm:text-[58px]">
            {HOME.ctaTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-[520px] text-[15px] leading-relaxed text-white/90">{HOME.ctaBody}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/book" variant="light" chevron className="on-dark px-6">
              Book a trip
            </ButtonLink>
            <ButtonLink to="/contact" variant="ghost" className="on-dark border border-white/60 px-6 text-white hov:bg-white/15">
              Ask Abhishek
            </ButtonLink>
          </div>
          <div className="mt-7 flex flex-col items-center gap-1.5">
            <p className="text-[13px] text-snow/80">
              Proprietor · <strong className="font-semibold text-white">{BRAND.owner}</strong>
            </p>
            <a
              href={`tel:${BRAND.phone.replace(/\s/g, '')}`}
              className="on-dark inline-flex items-center gap-2 text-[20px] font-semibold text-white underline decoration-white/35 underline-offset-4 transition-colors hover:text-moss-soft hover:decoration-white sm:text-[22px]"
            >
              <Phone className="size-4 shrink-0" aria-hidden />
              <span>{BRAND.phone}</span>
            </a>
            <p className="mt-0.5 text-[12px] text-snow/70">Replies within 24 hours</p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Activities />
      <SeasonStory />
      <Property />
      <Retreats />
      <section className="border-y border-line bg-mist py-24 sm:py-28" aria-label={HOME.testimonialsTitle} id="testimonials">
        <Container>
          <div className="flex flex-col items-center gap-2 text-center">
            <p className="eyebrow">{HOME.testimonialsTitle}</p>
            <p className="inline-flex items-center gap-1.5 text-[13px] text-muted">
              <Star className="size-3.5 fill-moss text-moss" aria-hidden />
              <span>4.9 out of 5</span>
              <span aria-hidden>·</span>
              <ShieldCheck className="size-3.5 text-moss" aria-hidden />
              <span>3,200+ travellers since 2013</span>
            </p>
          </div>
          <div className="mt-8">
            <Testimonials />
          </div>
        </Container>
      </section>
      <HimalayanScenes />
      <Closing />
    </>
  )
}
