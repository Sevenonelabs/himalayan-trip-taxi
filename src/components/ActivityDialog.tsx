import { Calendar, Check, Clock, Gauge, MapPin } from 'lucide-react'

import { SEASONS, type Activity } from '../data'
import { ButtonLink } from './Button'
import { Chip } from './Chip'
import { Modal } from './Modal'
import { Photo } from './Photo'

/** Detail dialog for an activity, opened from any activity card. */
export function ActivityDialog({ activity, onClose }: { activity: Activity | null; onClose: () => void }) {
  return (
    <Modal open={!!activity} onClose={onClose} title={activity?.name ?? ''}>
      {activity && (
        <div className="flex flex-col gap-5">
          <Photo name={activity.image} className="aspect-[16/10] w-full" />
          <div className="flex flex-wrap gap-2">
            <Chip tone="moss">{SEASONS.find((s) => s.id === activity.season)?.label}</Chip>
            <Chip icon={<MapPin className="size-3.5" aria-hidden />}>{activity.location}</Chip>
            <Chip icon={<Clock className="size-3.5" aria-hidden />}>{activity.duration}</Chip>
            <Chip icon={<Gauge className="size-3.5" aria-hidden />}>{activity.level}</Chip>
            <Chip icon={<Calendar className="size-3.5" aria-hidden />}>{activity.bestMonths}</Chip>
            <Chip tone="outline">{activity.included ? 'Included in trips' : 'Bookable extra'}</Chip>
          </div>
          <p className="text-[15px] leading-relaxed text-body">{activity.body}</p>
          {activity.highlights.length > 0 && (
            <div className="rounded-lg bg-mist px-4 py-3.5">
              <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-muted">What to expect</p>
              <ul className="mt-2.5 flex flex-col gap-2 text-[14px] text-ink">
                {activity.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-moss" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <ButtonLink to={`/retreats?season=${activity.season}`} variant="ink" chevron>
              See {SEASONS.find((s) => s.id === activity.season)?.label.toLowerCase()} trips
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline">
              Ask Abhishek to add this
            </ButtonLink>
          </div>
        </div>
      )}
    </Modal>
  )
}
