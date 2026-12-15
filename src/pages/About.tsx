import { Compass, MapPin, Mountain, Phone, ShieldCheck } from 'lucide-react'
import { animate, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Polaroid } from '../components/Polaroid'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ABOUT, BRAND } from '../data'
import { IMAGE_ALT } from '../lib/images'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const VALUE_ICONS = [Mountain, ShieldCheck, Compass] as const

/** Counts up to `value` the first time it scrolls into view. Reduced motion shows the value at once. */
function CountUp({ value, decimals = 0, plain = false }: { value: number; decimals?: number; plain?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [n, setN] = useState(plain ? value : 0)
  useEffect(() => {
    if (!inView || plain) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(value)
    const c = animate(0, value, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: setN })
    return () => c.stop()
  }, [inView, value, plain])
  return <span ref={ref}>{plain ? value : n.toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span>
}

export function About() {
  useDocumentTitle('About us')
  return (
    <>
      <PageHero eyebrow={ABOUT.eyebrow} title={ABOUT.title} intro={ABOUT.intro} image="valleyRoad" />

      {/* Story + captioned Polaroids */}
      <Container className="grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto grid w-full max-w-[540px] grid-cols-[1fr_0.86fr] items-start gap-5">
          <Polaroid name={ABOUT.polaroids[0].name} tilt={ABOUT.polaroids[0].tilt} caption={ABOUT.polaroids[0].caption} />
          <Polaroid name={ABOUT.polaroids[1].name} tilt={ABOUT.polaroids[1].tilt} caption={ABOUT.polaroids[1].caption} className="mt-14 sm:mt-16" />
        </Reveal>
        <Reveal className="flex flex-col gap-5 text-[15px] leading-[1.75] text-body">
          <p className="eyebrow">{ABOUT.storyEyebrow}</p>
          <h2 className="display -mt-2 text-[34px] sm:text-[44px]">{ABOUT.storyTitle}</h2>
          {ABOUT.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <blockquote className="mt-2 border-l-2 border-moss pl-5">
            <p className="font-display text-[21px] leading-[1.35] text-ink italic">{ABOUT.storyQuote.text}</p>
            <footer className="mt-2 text-[13px] font-medium tracking-wide text-muted">{ABOUT.storyQuote.attribution}</footer>
          </blockquote>
        </Reveal>
      </Container>

      {/* Editorial stats strip */}
      <section className="bg-pine py-20 text-snow sm:py-24" aria-label="In numbers">
        <Container>
          <dl className="grid grid-cols-2 gap-y-12 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-snow/15">
            {ABOUT.stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-2 px-4 text-center lg:px-6">
                <dd className="font-display text-[48px] leading-none text-white tabular-nums sm:text-[62px]">
                  <CountUp value={s.value} decimals={s.decimals} plain={s.plain} />
                  {s.suffix}
                </dd>
                <dt className="order-last text-[14px] font-medium text-snow">{s.label}</dt>
                <span className="order-last text-[12px] text-snow/65">{s.detail}</span>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Values */}
      <Container className="py-20 sm:py-28">
        <SectionHeading eyebrow={ABOUT.valuesEyebrow} title={ABOUT.valuesTitle} intro={ABOUT.valuesIntro} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {ABOUT.values.map((v, i) => {
            const Icon = VALUE_ICONS[i % VALUE_ICONS.length]
            return (
              <Reveal key={v.title} delay={i * 0.06} className="flex flex-col justify-between border border-line bg-mist p-8">
                <div>
                  <div className="flex items-center justify-between border-b border-line pb-5">
                    <span className="font-display text-[15px] tracking-widest text-muted tabular-nums">{v.number}</span>
                    <span className="round inline-flex size-9 items-center justify-center rounded-full bg-moss-soft text-moss-2" aria-hidden>
                      <Icon className="size-4" strokeWidth={1.7} />
                    </span>
                  </div>
                  <h3 className="display mt-6 text-[26px]">{v.title}</h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-body">{v.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>

      {/* Photo triptych with editorial captions */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8" aria-labelledby="gallery-title">
        <div className="mb-8 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">{ABOUT.galleryEyebrow}</p>
            <h2 id="gallery-title" className="display mt-2 text-[28px] sm:text-[36px]">
              {ABOUT.galleryTitle}
            </h2>
          </div>
          <p className="text-[13px] text-muted">Kangra · Kullu · Lahaul &amp; Spiti</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {ABOUT.gallery.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.06}>
              <figure className="group flex flex-col gap-3">
                <div className="overflow-hidden">
                  <Photo
                    name={item.name}
                    alt={IMAGE_ALT[item.name]}
                    className="aspect-[4/3] w-full"
                    imgClassName="transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="text-[13px] text-muted">{item.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-20 sm:py-28" aria-labelledby="team-title">
        <Container>
          <SectionHeading id="team-title" eyebrow={ABOUT.teamEyebrow} title={ABOUT.teamTitle} intro={ABOUT.teamIntro} />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT.team.map((t, i) => (
              <li key={t.name} className="flex">
                <Reveal delay={i * 0.05} className="flex h-full w-full flex-col border border-line bg-paper p-6">
                  <div className="flex items-center gap-4">
                    <span className="round inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-moss-soft font-display text-[22px] text-moss-2" aria-hidden>
                      {t.name
                        .split(' ')
                        .map((w) => w[0])
                        .join('')}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[16px] font-medium text-ink">{t.name}</h3>
                      <p className="text-[13px] font-medium text-moss">{t.role}</p>
                    </div>
                  </div>
                  <p className="mt-5 pb-5 text-[14px] leading-[1.65] text-body">{t.bio}</p>
                  <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-[12px] text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5 text-moss" aria-hidden />
                      {t.base}
                    </span>
                    <span>{t.since}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          {/* Closing editorial CTA */}
          <Reveal className="mt-20 grid overflow-hidden border border-line bg-mist lg:grid-cols-[1.05fr_1fr]">
            <Photo name="taxiCab" alt={IMAGE_ALT.taxiCab} className="h-[260px] w-full sm:h-[340px] lg:h-full" />
            <div className="flex flex-col justify-center gap-5 p-8 sm:p-12 lg:p-14">
              <p className="eyebrow">{ABOUT.cta.eyebrow}</p>
              <h2 className="display text-[32px] sm:text-[40px]">{ABOUT.cta.title}</h2>
              <p className="max-w-[460px] text-[15px] leading-[1.7] text-body">{ABOUT.cta.body}</p>
              <div className="border-l-2 border-moss pl-4">
                <p className="text-[11px] font-medium tracking-[0.12em] text-muted uppercase">Proprietor</p>
                <p className="display mt-0.5 text-[20px] font-semibold text-ink">{BRAND.owner}</p>
                <a
                  href={`tel:${BRAND.phone.replace(/\s/g, '')}`}
                  className="mt-1 inline-flex items-center gap-2 text-[19px] font-semibold text-moss transition-colors hover:text-moss-2"
                >
                  <Phone className="size-4 shrink-0" aria-hidden />
                  <span>{BRAND.phone}</span>
                </a>
              </div>
              <p className="text-[13px] text-muted">{BRAND.hours}</p>
              <div className="mt-2 flex flex-wrap gap-3">
                <ButtonLink to="/contact" variant="ink" chevron>
                  Write to Abhishek
                </ButtonLink>
                <ButtonLink to="/retreats" variant="outline">
                  Browse trips
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
