import { cx } from '../lib/cx'
import { Icon, type IconName } from './Icon'

/** Icon rows divided by hairlines, as on the chalet fact sheet. */
export function AmenityList({ items, className }: { items: readonly { icon: IconName; text: string }[]; className?: string }) {
  return (
    <ul className={cx('divide-y divide-line-strong/70', className)}>
      {items.map((a) => (
        <li key={a.text} className="flex items-center gap-3 py-3.5 text-[13px] font-medium tracking-[0.01em] text-ink">
          <Icon name={a.icon} className="size-[18px] shrink-0 text-ink" />
          {a.text}
        </li>
      ))}
    </ul>
  )
}
