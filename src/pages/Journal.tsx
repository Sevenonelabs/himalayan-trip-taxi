import { Link } from 'react-router'

import { Chip } from '../components/Chip'
import { Container } from '../components/Container'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Polaroid } from '../components/Polaroid'
import { Reveal } from '../components/Reveal'
import { POSTS } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { formatDate } from '../shared/dates'

export function Journal() {
  useDocumentTitle('Travel notes')
  const [lead, ...rest] = POSTS
  return (
    <>
      <PageHero eyebrow="Travel notes" title="Road notes from Himachal" intro="Planning guides, road conditions and the food worth stopping for." image="valleyRoad" />
      <Container className="py-14 sm:py-20">
        <Reveal>
          <article className="group relative grid items-center gap-10 bg-mist p-6 sm:p-12 lg:grid-cols-[1fr_320px]">
            <div className="flex flex-col items-start gap-4">
              <Chip tone="light">{lead.tag}</Chip>
              <h2 className="display text-[32px] sm:text-[40px]">
                <Link to={`/journal/${lead.slug}`} className="after:absolute after:inset-0 hov:text-moss">
                  {lead.title}
                </Link>
              </h2>
              <p className="max-w-[540px] text-[15px] leading-relaxed text-body">{lead.excerpt}</p>
              <p className="text-[13px] text-muted">
                {formatDate(lead.date)}, {lead.minutes} minute read
              </p>
            </div>
            <Polaroid name={lead.image} tilt={-2.5} className="mx-auto max-w-[300px]" />
          </article>
        </Reveal>
        <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <article className="group relative flex flex-col">
                <Photo name={p.image} alt="" zoom className="aspect-[4/3]" />
                <p className="mt-5 text-[13px] text-muted">
                  {p.tag}, {formatDate(p.date, { day: 'numeric', month: 'long' })}
                </p>
                <h2 className="display mt-2 text-[26px]">
                  <Link to={`/journal/${p.slug}`} className="after:absolute after:inset-0 hov:text-moss">
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-body">{p.excerpt}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  )
}
