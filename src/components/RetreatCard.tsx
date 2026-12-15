import { ArrowUpRight, Moon, Users } from 'lucide-react'
import { Link } from 'react-router'

import { SEASONS, type Retreat } from '../data'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { Chip } from './Chip'
import { Photo } from './Photo'

/** A retreat with photo, season chips, length, group size and price from. The whole card is the link. */
export function RetreatCard({ retreat, className, headingLevel = 'h3', tone = 'mist' }: { retreat: Retreat; className?: string; headingLevel?: 'h2' | 'h3'; tone?: 'mist' | 'paper' }) {
  const { money } = useStore()
  const H = headingLevel
  return (
    <article
      className={cx(
        'group relative flex flex-col overflow-hidden rounded-[var(--radius-sm)] border border-line/80 transition-[transform,box-shadow,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-soft)] hov:-translate-y-1 hov:border-line-strong hov:shadow-card',
        tone === 'mist' ? 'bg-mist' : 'bg-paper',
        className,
      )}
    >
      <div className="relative">
        <Photo name={retreat.image} zoom alt="" className="aspect-[4/3] w-full" />
        <div className="absolute top-3 left-3 flex gap-1.5">
          {retreat.seasons.map((s) => (
            <Chip key={s} tone="light">
              {SEASONS.find((x) => x.id === s)?.label}
            </Chip>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[13px] text-muted">{retreat.tagline}</p>
        <H className="display mt-2 text-[28px]">
          <Link to={`/retreats/${retreat.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-moss [&:focus-visible]:after:outline-offset-2 [&:focus-visible]:after:[outline-style:solid]">
            {retreat.name}
          </Link>
        </H>
        <p className="mt-3 line-clamp-3 text-[14px] leading-[1.6] text-body">{retreat.summary}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <dl className="flex gap-4 text-[13px] text-ink">
            <div className="flex items-center gap-1.5">
              <dt className="sr-only">Length</dt>
              <Moon className="size-4" strokeWidth={1.6} aria-hidden />
              <dd>{retreat.nights} nights</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <dt className="sr-only">Group size</dt>
              <Users className="size-4" strokeWidth={1.6} aria-hidden />
              <dd>Up to {retreat.groupMax}</dd>
            </div>
          </dl>
          <div className="text-right">
            <p className="text-[12px] text-muted">From</p>
            <p className="text-[18px] font-semibold tabular-nums text-ink">{money(retreat.price)}</p>
          </div>
        </div>
      </div>
      <span className="round absolute top-3 right-3 inline-flex size-10 items-center justify-center rounded-full bg-white/95 text-ink opacity-0 shadow-sm transition-[opacity,transform] duration-[var(--duration-base)] group-hov:opacity-100" aria-hidden>
        <ArrowUpRight className="size-4" />
      </span>
    </article>
  )
}
