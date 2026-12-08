import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'

import { bySlug, initiatives } from '../../data/site'
import { Lines, Reveal } from '../components/motion'

export function Initiative() {
  const { slug } = useParams()
  const initiative = slug ? bySlug(slug) : undefined
  if (!initiative) return <Navigate to="/" replace />

  const index = initiatives.findIndex((i) => i.slug === initiative.slug)
  const next = initiatives[(index + 1) % initiatives.length]

  return (
    <article className="mx-auto max-w-[1280px] px-5 pt-32 sm:px-8 sm:pt-36">
      <Link
        to="/#initiatives"
        className="inline-flex h-9 items-center gap-1.5 text-[13.5px] text-muted transition-colors hover:text-fg"
      >
        <ArrowLeft className="size-4" />
        All initiatives
      </Link>

      <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-accent">{initiative.category}</p>
          <Lines
            as="h1"
            className="font-display mt-5 max-w-3xl text-balance text-[clamp(36px,5.6vw,68px)]"
            lines={[initiative.title]}
          />
        </div>
        <Reveal delay={0.15} className="max-w-md text-pretty text-[15.5px] leading-relaxed text-muted lg:pb-2">
          {initiative.summary}
        </Reveal>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
        <Reveal>
          <dl className="glass grid grid-cols-2 gap-x-6 gap-y-6 rounded-card p-6 text-[13.5px] lg:grid-cols-1">
            {[
              ['Company', initiative.company],
              ['Year', initiative.year],
              ['Focus', initiative.category],
              ['My role', initiative.role],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-line pt-3 first:border-t-0 first:pt-0">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-faint">{label}</dt>
                <dd className="mt-1.5 text-fg/90">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="max-w-2xl">
          <Reveal>
            <h2 className="text-[11px] uppercase tracking-[0.28em] text-accent">Objective</h2>
            <p className="font-display mt-4 text-pretty text-[24px] leading-[1.25] sm:text-[30px]">
              {initiative.objective}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <h2 className="text-[11px] uppercase tracking-[0.28em] text-accent">What I did</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {initiative.activities.map((activity) => (
                <li key={activity} className="flex gap-3 border-b border-line pb-3 text-[15px] leading-relaxed text-fg/85">
                  <span className="mt-[9px] size-1 shrink-0 rounded-full bg-line-strong" aria-hidden />
                  {activity}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12} className="mt-10">
            <h2 className="text-[11px] uppercase tracking-[0.28em] text-accent">Outcome</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {initiative.outcome.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-[14px] border border-accent/25 bg-accent/[0.06] p-4 text-[14.5px] leading-relaxed text-fg/90"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <Link to={`/initiatives/${next.slug}`} className="group mt-24 block border-t border-line pt-10">
        <p className="text-[11px] uppercase tracking-[0.28em] text-muted">Next initiative</p>
        <div className="mt-3 flex items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(30px,5vw,64px)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
            {next.title}
          </h2>
          <ArrowUpRight className="mb-2 size-7 shrink-0 text-accent transition-transform duration-500 group-hover:-translate-y-1" />
        </div>
      </Link>
    </article>
  )
}
