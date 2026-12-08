import { ArrowUpRight, Download, Mail } from 'lucide-react'

import { education, experience, languages, site, values } from '../../data/site'
import { Lines, Reveal } from '../components/motion'
import { ProfileFrame } from '../components/ProfileFrame'

export function About() {
  return (
    <article className="mx-auto max-w-[1280px] px-5 pt-32 sm:px-8 sm:pt-36">
      <p className="text-[11px] uppercase tracking-[0.28em] text-accent">About</p>
      <Lines
        as="h1"
        className="font-display mt-5 max-w-4xl text-balance text-[clamp(34px,5.4vw,66px)]"
        lines={['A computer science graduate', 'who ended up looking', <>after <span className="text-accent">people</span>.</>]}
      />

      <div className="mt-14 grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <Reveal>
            <ProfileFrame className="mx-auto w-full max-w-[340px]" />
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-accent px-5 text-[14px] font-medium text-bg transition-colors hover:bg-accent-soft"
              >
                <Mail className="size-4" />
                Email me
              </a>
              <a
                href={site.resume}
                download
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] border border-line-strong px-5 text-[14px] text-fg transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="size-4" />
                Download resume
              </a>
            </div>
          </Reveal>
        </div>

        <div>
          <Reveal className="text-pretty text-[18px] leading-relaxed text-fg/90 sm:text-[20px]">
            <p>
              I studied Computer Science at Gomal University, expecting to spend my career in software. What I found
              instead was that the part of every team I cared about most was the team itself: who joined, how quickly
              they settled in, and whether the rules they were working under made sense.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-7 flex flex-col gap-5 text-[15.5px] leading-relaxed text-muted">
            <p>
              That led me into HR management in technology companies. At Virtoxed Technologies I was the first HR hire
              for a 20-person team, building the recruitment, records and attendance routines from scratch. At Nextpak
              Agile Solutions I now run the whole function for 50+ people: recruitment, onboarding and offboarding,
              monthly payroll inputs, attendance in Jibble, policies, employee relations, engagement, and the daily
              reporting that management relies on.
            </p>
            <p>
              The work is unglamorous and I like it that way. A policy is only worth writing if people can follow it,
              and a payroll input is only worth preparing if the number behind it can be defended. I would rather
              spend an hour with someone filling in a missed punch than send a deduction nobody understands.
            </p>
            <p>
              Because I came from a technical background, systems do not slow me down. I administer the company’s
              in-house HR Portal and Employee Portal, work comfortably in Jibble and Google Sheets, and I am used to
              remote and hybrid teams where clarity has to be written down.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            <h2 className="text-[11px] uppercase tracking-[0.28em] text-accent">How I work</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value.title} className="glass-quiet rounded-card p-5">
                  <h3 className="text-[14.5px] font-medium">{value.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{value.body}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-12">
            <h2 className="text-[11px] uppercase tracking-[0.28em] text-accent">Experience</h2>
            <ol className="mt-5 divide-y divide-line border-y border-line">
              {experience.map((role) => (
                <li key={role.company} className="grid gap-2 py-6 sm:grid-cols-[180px_1fr]">
                  <span className="text-[13px] tabular-nums text-muted">{role.period}</span>
                  <span>
                    <span className="block text-[15.5px] font-medium">
                      {role.title}, {role.company}
                    </span>
                    <span className="mt-1 block text-[13.5px] text-muted">
                      {role.place} · {role.scale}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.22} className="mt-12 grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="text-[11px] uppercase tracking-[0.28em] text-accent">Education</h2>
              {education.map((entry) => (
                <div key={entry.degree} className="mt-4">
                  <p className="text-[15px] font-medium">{entry.degree}</p>
                  <p className="mt-1 text-[13.5px] text-muted">
                    {entry.school}, {entry.place}
                  </p>
                  <p className="mt-1 text-[13px] tabular-nums text-faint">{entry.period}</p>
                </div>
              ))}
            </div>
            <div>
              <h2 className="text-[11px] uppercase tracking-[0.28em] text-accent">Languages</h2>
              <ul className="mt-4 flex flex-col gap-2">
                {languages.map((language) => (
                  <li key={language.name} className="flex items-baseline justify-between gap-4 text-[14px]">
                    <span>{language.name}</span>
                    <span className="text-[12.5px] uppercase tracking-[0.14em] text-muted">{language.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.25} className="mt-12">
            <a
              href="#contact"
              className="link-draw inline-flex items-center gap-1.5 text-[15px] font-medium"
            >
              Let’s talk about your team
              <ArrowUpRight className="size-4 text-accent" />
            </a>
          </Reveal>
        </div>
      </div>
    </article>
  )
}
