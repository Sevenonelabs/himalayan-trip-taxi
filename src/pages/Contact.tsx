import { Mail, MapPin, Phone } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Accordion } from '../components/Accordion'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { LogoMark } from '../components/Logo'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { SectionHeading } from '../components/SectionHeading'
import { BRAND, CONTACT_TOPICS, FAQ } from '../data'
import { postJson } from '../lib/api'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateEnquiry, type FieldErrors } from '../shared/validation'

type Form = { name: string; email: string; topic: string; guests: string; month: string; message: string }
const EMPTY: Form = { name: '', email: '', topic: '', guests: '', month: '', message: '' }

function ValleyMap() {
  return (
    <svg viewBox="0 0 400 260" className="h-auto w-full" role="img" aria-label="Map: our office is near Mall Road in Dharamshala, on the road up from Chandigarh">
      <rect width="400" height="260" fill="var(--color-mist)" />
      <path d="M0 200 C80 170 120 210 200 180 S320 150 400 170 V260 H0Z" fill="var(--color-mist-2)" />
      <path d="M0 90 60 40 110 85 170 20 240 80 300 35 400 95 V0 H0Z" fill="#dfe6e1" />
      <path d="M-10 240 C70 220 120 160 190 150 S300 120 410 60" stroke="var(--color-line-strong)" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M-10 240 C70 220 120 160 190 150 S300 120 410 60" stroke="#fff" strokeWidth="2" strokeDasharray="6 6" fill="none" />
      <ellipse cx="300" cy="200" rx="46" ry="16" fill="#cfdfe6" />
      <text x="300" y="204" textAnchor="middle" fontSize="10" fill="var(--color-muted)" fontFamily="Inter">Beas river</text>
      <circle cx="190" cy="150" r="5" fill="var(--color-ink)" />
      <text x="190" y="173" textAnchor="middle" fontSize="11" fill="var(--color-ink)" fontFamily="Inter">Kangra</text>
      <circle cx="222" cy="122" r="16" fill="var(--color-moss)" opacity=".18" className="origin-[222px_122px] animate-breathe" />
      <circle cx="222" cy="122" r="7" fill="var(--color-moss)" />
      <text x="234" y="112" fontSize="11" fontWeight="600" fill="var(--color-moss-2)" fontFamily="Inter">Dharamshala office</text>
      <text x="16" y="230" fontSize="10" fill="var(--color-muted)" fontFamily="Inter">to Chandigarh, 8 h</text>
    </svg>
  )
}

export function Contact() {
  useDocumentTitle('Contact us')
  const [f, setF] = useState<Form>(EMPTY)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [state, setState] = useState<{ kind: 'idle' | 'sending' } | { kind: 'sent'; ref: string } | { kind: 'error'; msg: string }>({ kind: 'idle' })

  const set = (k: keyof Form, v: string) => {
    setF((x) => ({ ...x, [k]: v }))
    if (errors[k]) setErrors(({ [k]: _, ...rest }) => rest)
  }
  const payload = () => ({ ...f, guests: f.guests ? Number(f.guests) : undefined })

  async function submit(e: FormEvent) {
    e.preventDefault()
    const errs = validateEnquiry(payload())
    setErrors(errs)
    if (Object.keys(errs).length) return requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
    setState({ kind: 'sending' })
    const res = await postJson<{ reference: string }>('/api/enquiries', payload())
    if (!res.ok) {
      if (res.fieldErrors) setErrors(res.fieldErrors)
      return setState({ kind: 'error', msg: res.error })
    }
    setState({ kind: 'sent', ref: res.data.reference })
    setF(EMPTY)
  }

  return (
    <>
      <PageHero eyebrow="Contact us" title="Talk to Abhishek" intro="Tell us your dates, your group size and where you want to go. We answer every message ourselves, usually within a few hours." image="market" />
      <Container className="grid gap-14 py-14 sm:py-20 lg:grid-cols-[1fr_420px] lg:gap-20">
        <form onSubmit={submit} noValidate className="flex flex-col gap-5" aria-labelledby="form-title">
          <h2 id="form-title" className="display text-[30px]">
            Send a message
          </h2>
          {state.kind === 'sent' && (
            <FormMessage tone="success">
              Thank you. Your message is with us (reference <strong>{state.ref}</strong>). We will reply to you by email.
            </FormMessage>
          )}
          {state.kind === 'error' && <FormMessage tone="error">{state.msg}</FormMessage>}
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" error={errors.name}>
              <Input autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} />
            </Field>
            <Field label="Email" error={errors.email}>
              <Input type="email" autoComplete="email" value={f.email} onChange={(e) => set('email', e.target.value)} />
            </Field>
            <Field label="What is it about?" error={errors.topic} className="sm:col-span-2">
              <Select value={f.topic} onChange={(e) => set('topic', e.target.value)}>
                <option value="">Choose a topic</option>
                {CONTACT_TOPICS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </Select>
            </Field>
            <Field label="Travellers" optional error={errors.guests}>
              <Input type="number" inputMode="numeric" min={1} max={40} value={f.guests} onChange={(e) => set('guests', e.target.value)} />
            </Field>
            <Field label="Month you have in mind" optional error={errors.month}>
              <Input type="month" value={f.month} onChange={(e) => set('month', e.target.value)} />
            </Field>
            <Field label="Message" error={errors.message} className="sm:col-span-2">
              <Textarea value={f.message} onChange={(e) => set('message', e.target.value)} placeholder="Dates, who is coming, the places you want to see…" />
            </Field>
          </div>
          <Button type="submit" variant="ink" size="lg" loading={state.kind === 'sending'} chevron className="self-start">
            {state.kind === 'sending' ? 'Sending' : 'Send message'}
          </Button>
        </form>

        <aside className="flex flex-col gap-6" aria-label="Find us">
          <div className="overflow-hidden">
            <Photo name="mcleodganj" alt="" className="h-[200px]" />
          </div>
          <div className="overflow-hidden">
            <ValleyMap />
          </div>
          <div className="border-l-2 border-moss pl-4">
            <p className="text-[11px] font-medium tracking-[0.12em] text-muted uppercase">Proprietor</p>
            <p className="display mt-0.5 text-[22px] font-semibold text-ink">{BRAND.owner}</p>
            <a
              href={`tel:${BRAND.phone.replace(/\s/g, '')}`}
              className="mt-1 inline-flex items-center gap-2 text-[20px] font-semibold text-moss transition-colors hover:text-moss-2"
            >
              <Phone className="size-4 shrink-0" aria-hidden />
              <span>{BRAND.phone}</span>
            </a>
          </div>
          <ul className="flex flex-col divide-y divide-line border-y border-line text-[14px] text-ink">
            <li className="flex items-start gap-3 py-4">
              <MapPin className="mt-0.5 size-4 shrink-0 text-moss" aria-hidden />
              <span>{BRAND.address.join(', ')}</span>
            </li>
            <li className="flex items-center gap-3 py-2">
              <Phone className="size-4 shrink-0 text-moss" aria-hidden />
              <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} className="text-link inline-flex min-h-10 items-center text-[17px] font-semibold">
                {BRAND.phone}
              </a>
            </li>
            <li className="flex items-center gap-3 py-2">
              <Mail className="size-4 shrink-0 text-moss" aria-hidden />
              <a href={`mailto:${BRAND.email}`} className="text-link inline-flex min-h-10 items-center">
                {BRAND.email}
              </a>
            </li>
          </ul>
          <p className="flex items-center gap-3 text-[13px] text-muted">
            <LogoMark className="h-5 w-auto shrink-0 text-moss" />
            {BRAND.hours}.
          </p>
        </aside>
      </Container>

      <section className="bg-mist py-20 sm:py-24" aria-labelledby="faq-title">
        <Container narrow>
          <SectionHeading id="faq-title" title="Questions we are often asked" />
          <Accordion className="mt-12" items={FAQ.map((x) => ({ title: x.q, body: x.a }))} />
        </Container>
      </section>
    </>
  )
}
