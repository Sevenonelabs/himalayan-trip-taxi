import { Car, Heart, RotateCcw } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { ActivityCard } from '../components/ActivityCard'
import { AmenityList } from '../components/AmenityList'
import { Button, IconButton, type ButtonVariant } from '../components/Button'
import { Chip } from '../components/Chip'
import { Container } from '../components/Container'
import { Counter } from '../components/Counter'
import { CurrencyMenu } from '../components/CurrencyMenu'
import { EmptyState } from '../components/EmptyState'
import { Checkbox, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { Logo } from '../components/Logo'
import { Modal } from '../components/Modal'
import { NewsletterForm } from '../components/NewsletterForm'
import { Photo } from '../components/Photo'
import { Polaroid } from '../components/Polaroid'
import { RetreatCard } from '../components/RetreatCard'
import { SectionHeading } from '../components/SectionHeading'
import { Segmented } from '../components/Segmented'
import { Testimonials } from '../components/Testimonials'
import { useToast } from '../components/Toast'
import { ACTIVITIES, AMENITIES, RETREATS } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const COLORS: { name: string; token: string; hex: string; note?: string }[] = [
  { name: 'Paper', token: 'paper', hex: '#ffffff', note: 'Page' },
  { name: 'Mist', token: 'mist', hex: '#f6f6f4', note: 'Panels' },
  { name: 'Mist 2', token: 'mist-2', hex: '#ecece8' },
  { name: 'Line', token: 'line', hex: '#e4e4df' },
  { name: 'Line strong', token: 'line-strong', hex: '#c9cac4' },
  { name: 'Ink', token: 'ink', hex: '#121412', note: 'Headlines, buttons' },
  { name: 'Body', token: 'body', hex: '#3b3e3c', note: 'Running text' },
  { name: 'Muted', token: 'muted', hex: '#5f6460', note: 'Meta, AA on mist' },
  { name: 'Pine', token: 'pine', hex: '#12332b', note: 'Footer, stats' },
  { name: 'Pine 2', token: 'pine-2', hex: '#1b4539' },
  { name: 'Pine 3', token: 'pine-3', hex: '#0c241e' },
  { name: 'Moss', token: 'moss', hex: '#1f6a50', note: 'Links, eyebrows' },
  { name: 'Moss 2', token: 'moss-2', hex: '#175641' },
  { name: 'Moss soft', token: 'moss-soft', hex: '#e5efe9' },
  { name: 'Snow', token: 'snow', hex: '#f4f1ea', note: 'Text on pine' },
  { name: 'Danger', token: 'danger', hex: '#b03a2e' },
  { name: 'Danger soft', token: 'danger-soft', hex: '#f9e6e3' },
  { name: 'Scrim', token: 'scrim', hex: '#0b1512' },
]

const TYPE = [
  { label: 'Display XL, Garamond 58/1.0 caps', className: 'display text-[58px]', sample: 'Find stillness' },
  { label: 'Display L, Garamond 46/0.98 caps', className: 'display text-[46px]', sample: 'Available activities' },
  { label: 'Display M, Garamond 30/1.02 caps', className: 'display text-[30px]', sample: 'What amenities are here?' },
  { label: 'Display S, Garamond 26 caps', className: 'display text-[26px]', sample: 'Snowboarding' },
  { label: 'Quote, Garamond 30/1.3', className: 'font-display text-[30px] leading-[1.3] text-ink', sample: 'The most rested I have felt in years.' },
  { label: 'Body L, Inter 17/1.75', className: 'text-[17px] leading-[1.75] text-body', sample: 'The Spiti road opens in June, once the snow has cleared at Kunzum La.' },
  { label: 'Body, Inter 15/1.6', className: 'text-[15px] leading-[1.6] text-body', sample: 'A big timber house suits large families or groups of friends.' },
  { label: 'Small, Inter 14/1.6', className: 'text-[14px] leading-[1.6] text-body', sample: 'Glide down the wide slopes of the Stillhorn.' },
  { label: 'Meta, Inter 13', className: 'text-[13px] text-muted', sample: '4 nights, up to 10 guests' },
  { label: 'Eyebrow, Inter 12 medium, moss', className: 'eyebrow', sample: 'Taxi & stays' },
]

const SPACING = [4, 8, 12, 16, 20, 24, 32, 40, 56, 80, 112]
const RADII = [
  { name: 'xs', value: 'var(--radius-xs)', px: '4px' },
  { name: 'sm', value: 'var(--radius-sm)', px: '8px' },
  { name: 'md', value: 'var(--radius-md)', px: '14px' },
  { name: 'lg', value: 'var(--radius-lg)', px: '22px' },
  { name: 'pill', value: 'var(--radius-pill)', px: '999px' },
  { name: 'photo', value: '0', px: '0, photographs stay square-cornered' },
]
const SHADOWS = [
  { name: 'card', value: 'var(--shadow-card)' },
  { name: 'polaroid', value: 'var(--shadow-polaroid)' },
  { name: 'lift', value: 'var(--shadow-lift)' },
]
const MOTION = [
  { name: 'rise', note: '1s, ease-out-soft: page titles', className: 'animate-rise' },
  { name: 'settle', note: '2.6s: hero photos ease from 108% to 100%', className: 'animate-settle' },
  { name: 'fade-in', note: '0.4s: overlays', className: 'animate-fade-in' },
  { name: 'breathe', note: '6s loop: the map pin', className: 'animate-breathe' },
]

const STATES = ['default', 'hover', 'focus', 'pressed', 'disabled', 'loading'] as const

function Section({ id, title, children, note }: { id: string; title: string; children: ReactNode; note?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-28 border-t border-line py-14">
      <h2 id={`${id}-t`} className="display text-[34px]">
        {title}
      </h2>
      {note && <p className="mt-2 max-w-[640px] text-[14px] text-body">{note}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-[12px] text-muted">{children}</p>
}

export function Styleguide() {
  useDocumentTitle('Style guide')
  const [replay, setReplay] = useState(0)
  const [seg, setSeg] = useState<'summer' | 'monsoon' | 'winter'>('summer')
  const [count, setCount] = useState(2)
  const [modal, setModal] = useState(false)
  const toast = useToast()
  const nav = ['colour', 'type', 'spacing', 'radii', 'shadows', 'motion', 'buttons', 'controls', 'forms', 'feedback', 'cards', 'brand']

  return (
    <Container className="py-14 sm:py-20">
      <SectionHeading as="h1" size="xl" eyebrow="Design system" title="Style guide" intro="Every token and component on the Himalayan Trip & Taxi site, rendered by the real components. States are pinned with a data-force attribute." />
      <nav aria-label="Style guide sections" className="mt-10 flex flex-wrap justify-center gap-2">
        {nav.map((n) => (
          <a key={n} href={`#${n}`} className="round inline-flex h-10 items-center rounded-full bg-mist px-4 text-[13px] text-ink capitalize hover:bg-mist-2">
            {n}
          </a>
        ))}
      </nav>

      <Section id="colour" title="Colour" note="Text-bearing tokens pass WCAG AA on paper and mist. Moss is darkened from the brighter reference green so links pass on white.">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {COLORS.map((c) => (
            <li key={c.token}>
              <div className="h-20 rounded-[var(--radius-sm)] border border-line" style={{ background: c.hex }} />
              <p className="mt-2 text-[14px] font-medium text-ink">{c.name}</p>
              <p className="text-[12px] text-muted">
                {c.hex}, {c.token}
              </p>
              {c.note && <p className="text-[12px] text-muted">{c.note}</p>}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="type" title="Type" note="EB Garamond for display (always capitals), Inter for everything else.">
        <div className="flex flex-col divide-y divide-line">
          {TYPE.map((t) => (
            <div key={t.label} className="grid gap-2 py-5 md:grid-cols-[260px_1fr] md:items-baseline">
              <p className="text-[12px] text-muted">{t.label}</p>
              <p className={t.className}>{t.sample}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="spacing" title="Spacing" note="A 4px base. Page gutters are 20px on phones, 32px on tablets, 80px from 1024px.">
        <div className="flex flex-col gap-2">
          {SPACING.map((s) => (
            <div key={s} className="flex items-center gap-4">
              <span className="w-12 text-[12px] text-muted tabular-nums">{s}px</span>
              <span className="h-3 bg-moss" style={{ width: s * 2 }} />
            </div>
          ))}
        </div>
      </Section>

      <Section id="radii" title="Radii" note="Controls are squircles via corner-shape; pills and circles opt out with .round.">
        <div className="flex flex-wrap gap-6">
          {RADII.map((r) => (
            <div key={r.name} className="flex flex-col items-center gap-2">
              <div className="size-24 border border-line-strong bg-mist" style={{ borderRadius: r.value }} />
              <p className="text-[13px] text-ink">{r.name}</p>
              <p className="max-w-28 text-center text-[12px] text-muted">{r.px}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="shadows" title="Shadows">
        <div className="flex flex-wrap gap-8 bg-mist p-8">
          {SHADOWS.map((s) => (
            <div key={s.name} className="flex size-36 items-end bg-paper p-4 text-[13px] text-ink" style={{ boxShadow: s.value }}>
              {s.name}
            </div>
          ))}
        </div>
      </Section>

      <Section id="motion" title="Motion" note="Ease-out-soft cubic-bezier(0.22, 1, 0.36, 1). Durations: fast 160ms, base 320ms, slow 800ms. Reduced motion turns all of it off.">
        <Button variant="outline" size="sm" icon={<RotateCcw className="size-4" aria-hidden />} onClick={() => setReplay((n) => n + 1)}>
          Replay
        </Button>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" key={replay}>
          {MOTION.map((m) => (
            <div key={m.name} className="overflow-hidden bg-mist p-5">
              <div className="flex h-24 items-center justify-center">
                <span className={`round block size-14 rounded-full bg-pine ${m.className}`} />
              </div>
              <p className="mt-3 text-[14px] font-medium text-ink">{m.name}</p>
              <p className="text-[12px] text-muted">{m.note}</p>
            </div>
          ))}
          <div className="bg-mist p-5">
            <div className="flex h-24 items-center justify-center">
              <motion.span className="round block size-14 rounded-full bg-moss" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
            </div>
            <p className="mt-3 text-[14px] font-medium text-ink">reveal</p>
            <p className="text-[12px] text-muted">0.8s: sections lift 28px into view once</p>
          </div>
        </div>
      </Section>

      <Section id="buttons" title="Buttons" note="Every variant in every state. Hover, focus and pressed are pinned with data-force.">
        <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label="Button states, scrolls sideways">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr>
                <th scope="col" className="pb-3 text-[12px] font-normal text-muted">
                  Variant
                </th>
                {STATES.map((s) => (
                  <th key={s} scope="col" className="pb-3 text-[12px] font-normal text-muted capitalize">
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(['ink', 'outline', 'pine', 'light', 'ghost'] as ButtonVariant[]).map((v) => (
                <tr key={v} className="border-t border-line">
                  <th scope="row" className="py-4 pr-4 text-[13px] font-medium text-ink capitalize">
                    {v}
                  </th>
                  {STATES.map((s) => (
                    <td key={s} className={`py-4 pr-3 ${v === 'light' ? 'bg-mist-2' : ''}`}>
                      <Button
                        variant={v}
                        size="sm"
                        chevron={v === 'outline'}
                        disabled={s === 'disabled'}
                        loading={s === 'loading'}
                        data-force={['hover', 'focus', 'pressed'].includes(s) ? s : undefined}
                        tabIndex={-1}
                      >
                        {v === 'outline' ? 'Contact us' : 'Plan your stay'}
                      </Button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 flex flex-wrap items-end gap-6">
          <div>
            <Label>Sizes sm, md, lg</Label>
            <div className="flex items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>
          <div>
            <Label>Icon buttons: default, hover, focus, mist, ink, disabled</Label>
            <div className="flex items-center gap-3">
              <IconButton aria-label="Save">
                <Heart className="size-5" aria-hidden />
              </IconButton>
              <IconButton aria-label="Save (hover)" data-force="hover" tabIndex={-1}>
                <Heart className="size-5" aria-hidden />
              </IconButton>
              <IconButton aria-label="Save (focus)" data-force="focus" tabIndex={-1}>
                <Heart className="size-5" aria-hidden />
              </IconButton>
              <IconButton aria-label="Save (mist)" tone="mist">
                <Heart className="size-5" aria-hidden />
              </IconButton>
              <IconButton aria-label="Save (ink)" tone="ink">
                <Heart className="size-5" aria-hidden />
              </IconButton>
              <IconButton aria-label="Save (disabled)" disabled>
                <Heart className="size-5" aria-hidden />
              </IconButton>
            </div>
          </div>
          <div>
            <Label>Text link: default, hover</Label>
            <p className="flex flex-wrap gap-4 text-[14px] [&>a]:inline-flex [&>a]:min-h-10 [&>a]:items-center">
              <a href="#buttons" className="text-link">
                Read the planning guide
              </a>
              <a href="#buttons" className="text-link" data-force="hover" tabIndex={-1}>
                Read the planning guide
              </a>
            </p>
          </div>
        </div>
      </Section>

      <Section id="controls" title="Selection controls">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <Label>Segmented (arrow keys move the choice)</Label>
            <Segmented
              label="Season"
              value={seg}
              onChange={setSeg}
              options={[
                { value: 'summer', label: 'Summer', count: 4 },
                { value: 'monsoon', label: 'Monsoon', count: 2 },
                { value: 'winter', label: 'Autumn & winter', count: 3 },
              ]}
            />
            <Label>
              <span className="mt-6 block">Segmented on mist</span>
            </Label>
            <Segmented tone="mist" label="Pace" value="Gentle" onChange={() => {}} options={[{ value: 'Gentle', label: 'Gentle' }, { value: 'Active', label: 'Active' }]} />
          </div>
          <div>
            <Label>Counter: default, at minimum</Label>
            <div className="border-y border-line">
              <Counter label="Guests" note="Up to 12" value={count} min={1} max={12} onChange={setCount} />
              <Counter label="Children" value={0} min={0} max={4} onChange={() => {}} />
            </div>
            <Label>
              <span className="mt-6 block">Currency menu</span>
            </Label>
            <CurrencyMenu align="left" />
          </div>
        </div>
      </Section>

      <Section id="forms" title="Form fields">
        <div className="grid gap-6 md:grid-cols-3">
          <Field label="Default" hint="Helper text sits below">
            <Input placeholder="Your name" />
          </Field>
          <Field label="Hover">
            <Input placeholder="Your name" data-force="hover" tabIndex={-1} />
          </Field>
          <Field label="Focus">
            <Input placeholder="Your name" data-force="focus" tabIndex={-1} />
          </Field>
          <Field label="Filled">
            <Input defaultValue="Anja Brunner" />
          </Field>
          <Field label="Error" error="Enter a valid email address.">
            <Input defaultValue="anja@" />
          </Field>
          <Field label="Disabled">
            <Input disabled placeholder="Not available" />
          </Field>
          <Field label="Select">
            <Select defaultValue="b">
              <option value="a">Book a trip</option>
              <option value="b">Book a taxi only</option>
            </Select>
          </Field>
          <Field label="Textarea" optional className="md:col-span-2">
            <Textarea placeholder="Dates, who is coming…" />
          </Field>
          <div className="flex flex-col gap-2">
            <Label>Checkbox: off, on, error, disabled</Label>
            <Checkbox label="Massage, 60 minutes" />
            <Checkbox label="Private chef’s dinner" defaultChecked />
            <Checkbox label="I accept the booking conditions" error="Accept the booking conditions to continue." />
            <Checkbox label="Sold out" disabled />
          </div>
          <div className="md:col-span-2">
            <Label>Newsletter: light and dark (submit empty to see the error)</Label>
            <NewsletterForm tone="light" className="max-w-[380px]" />
            <div className="mt-4 bg-pine p-6">
              <NewsletterForm className="on-dark max-w-[380px]" />
            </div>
          </div>
        </div>
      </Section>

      <Section id="feedback" title="Feedback and overlays">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <Label>Form messages</Label>
            <FormMessage tone="success">Thank you. Your message is with us.</FormMessage>
            <FormMessage tone="error">We could not reach the server. Check your connection and try again.</FormMessage>
            <Label>
              <span className="mt-3 block">Loading skeleton</span>
            </Label>
            <div className="grid grid-cols-3 gap-2" aria-hidden>
              <div className="skeleton h-14 rounded-[var(--radius-sm)]" />
              <div className="skeleton h-14 rounded-[var(--radius-sm)]" />
              <div className="skeleton h-14 rounded-[var(--radius-sm)]" />
            </div>
            <Label>
              <span className="mt-3 block">Chips</span>
            </Label>
            <div className="flex flex-wrap gap-2 bg-mist-2 p-3">
              <Chip tone="light" icon={<Car className="size-3.5" aria-hidden />}>
                Hill driver
              </Chip>
              <Chip>Mist</Chip>
              <Chip tone="moss">Requested</Chip>
              <Chip tone="danger">Cancelled</Chip>
              <Chip tone="ink">Ink</Chip>
              <Chip tone="outline">Bookable extra</Chip>
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              <Button variant="ink" size="sm" onClick={() => setModal(true)}>
                Open a dialog
              </Button>
              <Button variant="outline" size="sm" onClick={() => toast('This is a toast. It closes by itself.')}>
                Show a toast
              </Button>
            </div>
          </div>
          <div>
            <Label>Empty state</Label>
            <EmptyState title="No trips yet" body="When you request a trip it will appear here." action={<Button size="sm">Browse trips</Button>} />
          </div>
        </div>
        <div className="mt-8">
          <Label>Accordion</Label>
          <Accordion items={[{ meta: 'Day 1', title: 'Arrive in Dharamshala', body: 'Pickup from Chandigarh and a slow evening on Mall Road.' }, { meta: 'Day 2', title: 'Snow day', body: 'A guided snow walk above Solang.' }]} />
        </div>
      </Section>

      <Section id="cards" title="Cards and content">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Label>Activity card</Label>
            <ActivityCard activity={ACTIVITIES[0]} />
          </div>
          <div>
            <Label>Trip card: default, hover</Label>
            <RetreatCard retreat={RETREATS[0]} />
          </div>
          <div>
            <Label>Polaroids</Label>
            <div className="grid grid-cols-2 gap-4 p-4">
              <Polaroid name="chai" tilt={-2} />
              <Polaroid name="viewpoint" tilt={7} />
            </div>
            <Label>
              <span className="mt-6 block">Amenity list</span>
            </Label>
            <AmenityList items={AMENITIES.slice(0, 3)} />
          </div>
        </div>
        <div className="mt-12 bg-mist py-14">
          <Testimonials />
        </div>
      </Section>

      <Section id="photography" title="Photography" note="Photographs stay square-cornered and load lazily with a soft placeholder.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(['hero', 'taxiCab', 'triundSunset', 'kasolCafe'] as const).map((n) => (
            <div key={n} className="overflow-hidden">
              <Photo name={n} alt="" className="aspect-[4/3] w-full" />
            </div>
          ))}
        </div>
      </Section>

      <Section id="brand" title="Brand">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex h-32 w-64 items-center justify-center border border-line">
            <Logo />
          </div>
          <div className="flex h-32 w-64 items-center justify-center bg-pine">
            <Logo light size="lg" />
          </div>
        </div>
      </Section>

      <Modal open={modal} onClose={() => setModal(false)} title="A dialog" description="Focus is trapped inside. Esc or the backdrop closes it and focus returns to the button.">
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setModal(false)}>
            Cancel
          </Button>
          <Button onClick={() => setModal(false)}>Confirm</Button>
        </div>
      </Modal>
    </Container>
  )
}
