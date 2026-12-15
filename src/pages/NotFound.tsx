import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { Photo } from '../components/Photo'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound({ title = 'This trail ends here', body = 'The page you were looking for has moved or never existed. The mountains, happily, are still where we left them.' }: { title?: string; body?: string }) {
  useDocumentTitle('Page not found')
  return (
    <section className="relative isolate overflow-hidden">
      <Photo name="snow" alt="" className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/92 via-white/80 to-white/30" aria-hidden />
      <Container className="flex min-h-[70svh] flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-4 text-[44px] sm:text-[62px]">{title}</h1>
        <p className="mt-5 max-w-[480px] text-[15px] leading-relaxed text-body">{body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/" variant="ink">
            Back to the start
          </ButtonLink>
          <ButtonLink to="/retreats" variant="outline" chevron>
            Browse trips
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
