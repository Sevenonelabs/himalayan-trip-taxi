import { useState, type ImgHTMLAttributes } from 'react'

import { cx } from '../lib/cx'
import { IMAGE_ALT, IMAGES, type PhotoKey } from '../lib/images'

/** A photograph from the image map, with a soft placeholder until it loads. Pass `alt=""` when decorative. */
export function Photo({ name, alt, className, imgClassName, zoom = false, ...rest }: { name: PhotoKey; alt?: string; className?: string; imgClassName?: string; zoom?: boolean } & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'>) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={cx(!/\b(absolute|fixed)\b/.test(className ?? '') && 'relative', 'overflow-hidden bg-mist-2', !loaded && 'skeleton', className)}>
      <img
        src={IMAGES[name]}
        alt={alt ?? IMAGE_ALT[name]}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && el.naturalWidth) setLoaded(true)
        }}
        className={cx(
          'size-full object-cover transition-[opacity,transform] duration-[var(--duration-slow)] ease-[var(--ease-out-soft)]',
          loaded ? 'opacity-100' : 'opacity-0',
          zoom && 'group-hov:scale-[1.04]',
          imgClassName,
        )}
        {...rest}
      />
    </div>
  )
}
