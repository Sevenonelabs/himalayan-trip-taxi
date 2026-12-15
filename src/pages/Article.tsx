import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { Photo } from '../components/Photo'
import { POSTS } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { formatDate } from '../shared/dates'
import { NotFound } from './NotFound'

export function Article() {
  const { slug } = useParams()
  const post = POSTS.find((p) => p.slug === slug)
  useDocumentTitle(post?.title ?? 'Article not found')
  if (!post) return <NotFound title="No such article" body="That article has gone for a walk. Try the journal for everything we have written." />
  const next = POSTS[(POSTS.indexOf(post) + 1) % POSTS.length]
  return (
    <article>
      <Container narrow className="pt-10 sm:pt-14">
        <Link to="/journal" className="inline-flex min-h-10 items-center gap-1.5 text-[14px] text-body hov:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> Travel notes
        </Link>
        <header className="mx-auto mt-8 flex max-w-[760px] flex-col items-center text-center">
          <p className="eyebrow">{post.tag}</p>
          <h1 className="display mt-4 animate-rise text-[40px] sm:text-[56px]">{post.title}</h1>
          <p className="mt-5 text-[13px] text-muted">
            {formatDate(post.date, { day: 'numeric', month: 'long', year: 'numeric' })}, {post.minutes} minute read
          </p>
        </header>
      </Container>
      <div className="mx-auto mt-12 max-w-[1100px] px-5 sm:px-8">
        <Photo name={post.image} loading="eager" className="aspect-[16/8]" imgClassName="animate-settle" />
      </div>
      <Container narrow className="py-14 sm:py-20">
        {post.image2 && (
          <div className="mx-auto mb-10 max-w-[1100px] px-5 sm:px-8">
            <Photo name={post.image2} alt="" className="aspect-[16/8]" />
          </div>
        )}
        <div className="mx-auto flex max-w-[640px] flex-col gap-6 text-[17px] leading-[1.75] text-body">
          {post.body.map((p, i) => (
            <p key={i} className={i === 0 ? 'first-letter:float-left first-letter:mt-1 first-letter:mr-2 first-letter:font-display first-letter:text-[64px] first-letter:leading-[0.8] first-letter:text-ink' : ''}>
              {p}
            </p>
          ))}
        </div>
        <div className="mx-auto mt-16 flex max-w-[640px] flex-col items-start gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] text-body">
            Next:{' '}
            <Link to={`/journal/${next.slug}`} className="text-link font-medium">
              {next.title}
            </Link>
          </p>
          <ButtonLink to="/retreats" variant="ink" size="sm" chevron>
            Find your dates
          </ButtonLink>
        </div>
      </Container>
    </article>
  )
}
