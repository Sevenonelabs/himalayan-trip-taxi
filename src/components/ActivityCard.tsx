import { Link } from 'react-router'

import type { Activity } from '../data'
import { cx } from '../lib/cx'
import { Photo } from './Photo'

/** Tall photograph, location/duration metadata, capitalised name and a two-line summary. Clicking opens the activity. */
export function ActivityCard({ activity, onOpen, className }: { activity: Activity; onOpen?: (a: Activity) => void; className?: string }) {
  const { highlight } = activity
  const parts = highlight ? activity.summary.split(highlight.text) : [activity.summary]
  return (
    <article className={cx('group flex flex-col', className)}>
      <div onClick={() => onOpen?.(activity)} className="relative cursor-pointer overflow-hidden rounded-[var(--radius-sm)] border border-line/60 bg-mist" aria-hidden>
        <Photo name={activity.image} zoom alt="" className="aspect-[0.775] w-full" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-scrim/45 to-transparent" />
        <span className="round absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium tracking-[0.02em] text-ink shadow-xs backdrop-blur-sm">
          {activity.included ? 'Included in trips' : 'Bookable extra'}
        </span>
        <span className="round absolute right-3 bottom-3 rounded-full bg-scrim/70 px-2.5 py-1 text-[11px] font-medium text-snow backdrop-blur-sm">
          {activity.level}
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 text-[12px] text-muted">
        <span className="truncate">{activity.location}</span>
        <span className="shrink-0">{activity.duration}</span>
      </div>
      <h3 className="display mt-1.5 text-[26px]">
        <button type="button" onClick={() => onOpen?.(activity)} className="inline-flex min-h-10 items-center text-left transition-colors hov:text-moss group-hov:text-moss" aria-haspopup="dialog">
          {activity.name}
        </button>
      </h3>
      <p className="mt-1.5 max-w-[340px] text-[14px] leading-[1.6] text-body">
        {parts[0]}
        {highlight && parts.length > 1 && (
          <>
            <Link to={highlight.to} className="text-link">
              {highlight.text}
            </Link>
            {parts[1]}
          </>
        )}
      </p>
    </article>
  )
}
