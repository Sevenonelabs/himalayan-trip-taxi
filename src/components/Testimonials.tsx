import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { TESTIMONIALS } from '../data'
import { IconButton } from './Button'

/** One large quote at a time with previous/next controls and a position indicator. */
export function Testimonials() {
  const [i, setI] = useState(0)
  const t = TESTIMONIALS[i]
  const go = (d: number) => setI((x) => (x + d + TESTIMONIALS.length) % TESTIMONIALS.length)
  return (
    <div className="mx-auto flex max-w-[900px] flex-col items-center text-center" aria-roledescription="carousel" aria-label="Guest testimonials">
      <span className="font-display text-[90px] leading-[0.6] text-moss" aria-hidden>
        “
      </span>
      <div className="relative mt-6 min-h-[200px] w-full sm:min-h-[160px]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} aria-roledescription="slide" aria-label={`${i + 1} of ${TESTIMONIALS.length}`}>
            <blockquote className="font-display text-[24px] leading-[1.3] text-ink sm:text-[30px]">{t.quote}</blockquote>
            <figcaption className="mt-6 text-[14px] text-body">
              <span className="font-medium text-ink">{t.name}</span>, {t.from}. {t.retreat}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-8 flex items-center gap-4">
        <IconButton aria-label="Previous testimonial" onClick={() => go(-1)}>
          <ChevronLeft className="size-5" aria-hidden />
        </IconButton>
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
          {TESTIMONIALS.map((item, n) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-label={`Show testimonial ${n + 1} of ${TESTIMONIALS.length}`}
              onClick={() => setI(n)}
              className={`round h-1.5 cursor-pointer rounded-full transition-all duration-[var(--duration-base)] ${n === i ? 'w-6 bg-ink' : 'w-1.5 bg-line-strong hover:bg-muted'}`}
            />
          ))}
        </div>
        <IconButton aria-label="Next testimonial" onClick={() => go(1)}>
          <ChevronRight className="size-5" aria-hidden />
        </IconButton>
      </div>
    </div>
  )
}
