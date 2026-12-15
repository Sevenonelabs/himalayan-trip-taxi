import type { ReactNode } from 'react'

import type { PhotoKey } from '../lib/images'
import { Photo } from './Photo'

/** Inner-page opener: centred capitals and intro over white, with an optional full-width photo band below. */
export function PageHero({ eyebrow, title, intro, image, children }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; image?: PhotoKey; children?: ReactNode }) {
  return (
    <section className="pt-14 sm:pt-20">
      <div className="mx-auto flex max-w-[900px] flex-col items-center gap-5 px-5 text-center">
        {eyebrow && <p className="eyebrow animate-rise">{eyebrow}</p>}
        <h1 className="display animate-rise text-[42px] [animation-delay:60ms] sm:text-[60px]">{title}</h1>
        {intro && <div className="max-w-[600px] animate-rise text-[15px] leading-[1.65] text-body [animation-delay:120ms]">{intro}</div>}
        {children && <div className="animate-rise [animation-delay:180ms]">{children}</div>}
      </div>
      {image && (
        <div className="mx-auto mt-12 max-w-[1440px] overflow-hidden sm:mt-16">
          <Photo name={image} alt="" className="h-[260px] sm:h-[420px]" imgClassName="animate-settle" loading="eager" />
        </div>
      )}
    </section>
  )
}
