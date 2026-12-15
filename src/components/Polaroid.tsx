import { cx } from '../lib/cx'
import type { PhotoKey } from '../lib/images'
import { Photo } from './Photo'

/** An instant-film print: white border, deeper bottom margin, a slight tilt that straightens on hover. */
export function Polaroid({ name, tilt = 0, caption, className }: { name: PhotoKey; tilt?: number; caption?: string; className?: string }) {
  return (
    <figure
      style={{ '--tilt': `${tilt}deg` } as React.CSSProperties}
      className={cx(
        'group w-full bg-white p-[5.5%] pb-[17%] shadow-polaroid [transform:rotate(var(--tilt))] transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] hover:[transform:rotate(0deg)_translateY(-6px)]',
        className,
      )}
    >
      <Photo name={name} className="aspect-square rounded-none" />
      {caption && <figcaption className="mt-3 text-center font-display text-[15px] text-body italic">{caption}</figcaption>}
    </figure>
  )
}
