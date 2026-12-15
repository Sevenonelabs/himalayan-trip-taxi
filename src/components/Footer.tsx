import { ArrowUp, ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router'

import { BRAND, FOOTER } from '../data'
import { ButtonLink } from './Button'
import { Container } from './Container'
import { Logo } from './Logo'
import { NewsletterForm } from './NewsletterForm'

const ROUTES = [
  { label: 'Dharamshala & Triund', to: '/retreats' },
  { label: 'Manali & Solang', to: '/retreats' },
  { label: 'Spiti Valley circuit', to: '/retreats' },
  { label: 'Airport & rail pickups', to: '/stay' },
] as const

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-pine-3 text-snow/75">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(31,106,80,0.22),transparent_58%)]"
        aria-hidden
      />

      <Container className="relative pt-16 pb-10 sm:pt-20">
        <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <div>
            <Logo light size="lg" />
            <p className="mt-5 max-w-[440px] text-[15px] leading-relaxed text-snow/80">{FOOTER.blurb}</p>
            <div className="mt-5 border-l-2 border-moss pl-4">
              <p className="text-[11px] font-medium tracking-[0.12em] text-snow/60 uppercase">Proprietor</p>
              <p className="display mt-0.5 text-[20px] font-semibold text-white">{BRAND.owner}</p>
              <a
                href={`tel:${BRAND.phone.replace(/\s/g, '')}`}
                className="on-dark mt-1 inline-flex items-center gap-2 text-[20px] font-semibold text-snow transition-colors hover:text-white sm:text-[22px]"
              >
                <Phone className="size-4 shrink-0 text-moss-soft" aria-hidden />
                <span>{BRAND.phone}</span>
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ButtonLink to="/book" variant="light" size="sm" chevron className="on-dark px-5">
                Book a trip
              </ButtonLink>
            </div>
          </div>

          <div className="rounded-[var(--radius-md)] border border-white/12 bg-pine/75 p-6 backdrop-blur-sm sm:p-8 lg:w-full lg:max-w-[460px] lg:justify-self-end">
            <p className="text-[11px] font-medium tracking-[0.12em] text-snow/55 uppercase">Seasonal dispatch</p>
            <h2 className="display mt-2 text-[24px] text-snow sm:text-[28px]">{FOOTER.newsletterTitle}</h2>
            <p className="mt-2.5 mb-5 text-[14px] leading-relaxed text-snow/75">{FOOTER.newsletterBody}</p>
            <NewsletterForm tone="dark" className="on-dark" />
          </div>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr]">
          <div>
            <h2 className="display text-[20px] text-snow">{FOOTER.contactTitle}</h2>
            <ul className="mt-5 flex flex-col gap-5 text-[14px] leading-relaxed">
              <li>
                <span className="block text-[11px] font-medium tracking-[0.12em] text-snow/55 uppercase">Proprietor</span>
                <span className="display mt-0.5 block text-[18px] font-medium text-white">{BRAND.owner}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-1 size-4 shrink-0 text-snow/55" aria-hidden />
                <span>
                  <a className="on-dark block text-[20px] leading-tight font-semibold text-white transition-colors hover:text-moss-soft" href={`tel:${BRAND.phone.replace(/\s/g, '')}`}>
                    {BRAND.phone}
                  </a>
                  <span className="mt-1.5 flex items-center gap-2 text-[13px] text-snow/70">
                    <span className="inline-block size-1.5 rounded-full bg-moss" aria-hidden />
                    <Clock className="size-3.5 shrink-0" aria-hidden />
                    {BRAND.hours}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-snow/45" aria-hidden />
                <a className="on-dark transition-colors hover:text-white" href={`mailto:${BRAND.email}`}>
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-snow/45" aria-hidden />
                <address className="not-italic text-snow/75">
                  {BRAND.address.slice(1).map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </li>
            </ul>
          </div>

          {FOOTER.columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="display text-[20px] text-snow">{c.title}</h2>
              <ul className="mt-5 flex flex-col gap-1">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="on-dark group inline-flex min-h-10 items-center gap-1.5 text-[14px] transition-colors hover:text-white">
                      <span>{l.label}</span>
                      <ArrowUpRight className="size-3.5 shrink-0 text-snow/0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label="Popular routes">
            <h2 className="display text-[20px] text-snow">Routes</h2>
            <ul className="mt-5 flex flex-col gap-1">
              {ROUTES.map((r) => (
                <li key={r.label}>
                  <Link to={r.to} className="on-dark group inline-flex min-h-10 items-center gap-1.5 text-[14px] transition-colors hover:text-white">
                    <span>{r.label}</span>
                    <ArrowUpRight className="size-3.5 shrink-0 text-snow/0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>

      <div className="relative border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-[12px] text-snow/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. {FOOTER.legal}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <span className="hidden text-snow/45 md:inline">Dharamshala, HP · 32.2190° N, 76.3234° E</span>
            <a href="#main" className="on-dark inline-flex items-center gap-1.5 text-snow/80 transition-colors hover:text-white">
              <span>Back to top</span>
              <ArrowUp className="size-3.5" aria-hidden />
            </a>
          </div>
        </Container>
      </div>
    </footer>
  )
}
