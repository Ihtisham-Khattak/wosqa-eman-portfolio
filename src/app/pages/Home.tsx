import {
  ArrowUpRight,
  ClipboardList,
  Download,
  FileText,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Megaphone,
  UserCheck,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router'

import { education, experience, expertise, initiatives, languages, site, tools, values } from '../../data/site'
import { LinkedInIcon } from '../components/icons'
import { InitiativeCard } from '../components/InitiativeCard'
import { Lines, Reveal } from '../components/motion'
import { ProfileFrame } from '../components/ProfileFrame'

const icons: Record<string, LucideIcon> = {
  users: Users,
  userCheck: UserCheck,
  clipboard: ClipboardList,
  document: FileText,
  heart: HeartHandshake,
  megaphone: Megaphone,
}

function SectionLabel({ children }: { children: string }) {
  return <p className="text-[11px] uppercase tracking-[0.28em] text-accent">{children}</p>
}

export function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutTeaser />
      <Expertise />
      <Experience />
      <Initiatives />
      <Tools />
      <Education />
    </>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[10%] -top-[18%] h-[70%] w-[60%] animate-glow-a rounded-full bg-[radial-gradient(closest-side,rgb(196_154_108/0.22),transparent)] blur-3xl" />
        <div className="absolute -left-[12%] top-[12%] h-[60%] w-[55%] animate-glow-b rounded-full bg-[radial-gradient(closest-side,rgb(245_241_234/0.1),transparent)] blur-3xl" />
        <div className="grain absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 px-5 pb-16 pt-32 sm:px-8 sm:pt-36 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16 lg:pb-24 lg:pt-40">
        <div>
          <Reveal y={12}>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-fg/[0.04] px-3.5 py-1.5 backdrop-blur">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              <span className="text-[11.5px] tracking-[0.14em] text-muted uppercase">
                HR Manager · Islamabad / Rawalpindi
              </span>
            </div>
          </Reveal>

          <Lines
            as="h1"
            className="font-display mt-7 text-balance text-[clamp(31px,4.6vw,62px)]"
            lines={[
              'Building stronger teams.',
              <>Supporting the <span className="text-accent">people</span> in them.</>,
            ]}
          />

          <Reveal delay={0.35} className="mt-6 max-w-xl">
            <p className="text-pretty text-[16.5px] leading-relaxed text-muted sm:text-[17.5px]">{site.intro}</p>
          </Reveal>

          <Reveal delay={0.45} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex h-12 items-center gap-2 rounded-[12px] bg-accent px-6 text-[14.5px] font-medium text-bg transition-colors hover:bg-accent-soft"
            >
              Let’s connect
              <ArrowUpRight className="size-4" />
            </a>
            <a
              href={site.resume}
              download
              className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-line-strong px-6 text-[14.5px] text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <Download className="size-4" />
              Download resume
            </a>
          </Reveal>

          <Reveal delay={0.55} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-muted">
            <a href={`mailto:${site.email}`} className="link-draw inline-flex items-center gap-1.5 hover:text-fg">
              <Mail className="size-3.5 text-accent" />
              {site.email}
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="link-draw inline-flex items-center gap-1.5 hover:text-fg"
            >
              <LinkedInIcon className="size-3.5 text-accent" />
              LinkedIn
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-accent" />
              {site.location}
            </span>
          </Reveal>
        </div>

        <ProfileFrame className="mx-auto w-full max-w-[380px] pb-10 lg:max-w-none" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <dl className="glass grid grid-cols-2 gap-px overflow-hidden rounded-card sm:grid-cols-4">
            {site.stats.map((stat) => (
              <div key={stat.label} className="px-5 py-6 sm:px-6 sm:py-7">
                <dt className="font-display text-[34px] leading-none text-accent sm:text-[40px]">{stat.value}</dt>
                <dd className="mt-2 text-[12.5px] leading-snug text-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

function Marquee() {
  return (
    <div className="mt-16 overflow-hidden border-y border-line py-4 sm:mt-20" aria-hidden>
      <ul className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-[13px] uppercase tracking-[0.18em] text-muted">
        {[...site.marquee, ...site.marquee].map((item, i) => (
          <li key={i} className="flex items-center gap-8">
            {item}
            <span className="size-1 rounded-full bg-accent/70" />
          </li>
        ))}
      </ul>
    </div>
  )
}

function AboutTeaser() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div>
          <SectionLabel>About</SectionLabel>
          <Lines
            as="h2"
            className="font-display mt-5 text-balance text-[clamp(30px,4vw,46px)]"
            lines={['HR is the work', 'behind the work.']}
          />
          <Reveal delay={0.15} className="mt-6 max-w-md text-[15px] text-muted">
            <p>{site.summary}</p>
            <Link to="/about" className="link-draw mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-fg">
              More about me
              <ArrowUpRight className="size-4 text-accent" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="grid gap-3 sm:grid-cols-2">
          {values.map((value) => (
            <div key={value.title} className="glass-quiet rounded-card p-5">
              <h3 className="text-[14.5px] font-medium text-fg">{value.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{value.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function Expertise() {
  return (
    <section id="expertise" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <SectionLabel>Core competencies</SectionLabel>
          <Lines as="h2" className="font-display mt-5 text-[clamp(32px,4.4vw,50px)]" lines={['What I do well']} />
        </div>
        <Reveal className="max-w-sm text-[14px] leading-relaxed text-muted sm:text-right">
          Six areas, all of them hands-on. Every item below is something I have owned in a real role.
        </Reveal>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {expertise.map((group, index) => {
          const Icon = icons[group.icon] ?? Users
          return (
            <Reveal key={group.title} delay={(index % 3) * 0.06}>
              <div className="group glass flex h-full flex-col rounded-card p-6 transition-colors duration-500 hover:border-accent/35">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-[12px] border border-line bg-fg/[0.04] text-accent">
                    <Icon className="size-[18px]" />
                  </span>
                  <h3 className="text-[16px] font-medium">{group.title}</h3>
                </div>
                <p className="mt-4 text-[13.5px] leading-relaxed text-muted">{group.blurb}</p>
                <ul className="mt-5 flex flex-col gap-2 border-t border-line pt-5">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[13px] leading-snug text-fg/85">
                      <span className="mt-[7px] size-1 shrink-0 rounded-full bg-accent/80" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionLabel>Professional experience</SectionLabel>
      <Lines as="h2" className="font-display mt-5 text-[clamp(32px,4.4vw,50px)]" lines={['Where I have done it']} />

      <div className="mt-12 flex flex-col gap-6">
        {experience.map((role, index) => (
          <Reveal key={role.company} delay={index * 0.08}>
            <article className="glass rounded-card p-6 sm:p-8">
              <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-[26px] sm:text-[30px]">{role.title}</h3>
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] uppercase tracking-[0.14em] text-accent">
                      {role.scale}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[15px] text-fg/90">
                    {role.company}
                    <span className="text-faint"> · {role.place}</span>
                  </p>
                </div>
                <p className="shrink-0 text-[13px] tabular-nums text-muted sm:text-right">{role.period}</p>
              </div>

              <p className="mt-5 max-w-3xl text-pretty text-[15px] leading-relaxed text-muted">{role.summary}</p>

              <div className="mt-6 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
                <ul className="flex flex-col gap-3">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[13.8px] leading-relaxed text-fg/80">
                      <span className="mt-[8px] size-1 shrink-0 rounded-full bg-line-strong" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="rounded-[14px] border border-accent/25 bg-accent/[0.06] p-5">
                  <p className="text-[10.5px] uppercase tracking-[0.2em] text-accent">Impact</p>
                  <ul className="mt-3 flex flex-col gap-3">
                    {role.achievements.map((item) => (
                      <li key={item} className="text-[13.5px] leading-relaxed text-fg/90">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Initiatives() {
  return (
    <section id="initiatives" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <SectionLabel>Selected work</SectionLabel>
          <Lines as="h2" className="font-display mt-5 text-[clamp(32px,4.4vw,50px)]" lines={['HR initiatives']} />
        </div>
        <Reveal className="max-w-sm text-[14px] leading-relaxed text-muted sm:text-right">
          Real projects from the last two roles, with the objective, what I did and what came of it.
        </Reveal>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {initiatives.map((initiative, index) => (
          <InitiativeCard key={initiative.slug} initiative={initiative} index={index} />
        ))}
      </div>
    </section>
  )
}

function Tools() {
  return (
    <section id="tools" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionLabel>Tools & systems</SectionLabel>
          <Lines as="h2" className="font-display mt-5 text-[clamp(30px,4vw,44px)]" lines={['The stack', 'I work in']} />
          <Reveal delay={0.12} className="mt-5 max-w-sm text-[14px] leading-relaxed text-muted">
            HR software is not the interesting part of the job, but being fluent in it is what makes the rest of the
            job possible.
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {tools.map((group, index) => (
            <Reveal key={group.group} delay={index * 0.05}>
              <div className="glass-quiet h-full rounded-card p-5">
                <h3 className="text-[13px] uppercase tracking-[0.16em] text-faint">{group.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-fg/[0.03] px-3 py-1.5 text-[12.5px] text-fg/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <SectionLabel>Education</SectionLabel>
          <Lines as="h2" className="font-display mt-5 text-[clamp(30px,4vw,44px)]" lines={['Where it started']} />
          <Reveal delay={0.12} className="mt-8 flex flex-col gap-4">
            {education.map((entry) => (
              <div key={entry.degree} className="glass rounded-card p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[12px] border border-line bg-fg/[0.04] text-accent">
                    <GraduationCap className="size-[18px]" />
                  </span>
                  <span className="text-[12.5px] tabular-nums text-muted">{entry.period}</span>
                </div>
                <h3 className="mt-4 text-[16px] font-medium">{entry.degree}</h3>
                <p className="mt-1 text-[14px] text-fg/85">
                  {entry.school}
                  <span className="text-faint"> · {entry.place}</span>
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{entry.note}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <div>
          <SectionLabel>Languages</SectionLabel>
          <Lines as="h2" className="font-display mt-5 text-[clamp(30px,4vw,44px)]" lines={['How I communicate']} />
          <Reveal delay={0.12} className="mt-8">
            <ul className="divide-y divide-line border-y border-line">
              {languages.map((language) => (
                <li key={language.name} className="flex items-center justify-between py-5">
                  <span className="text-[16px]">{language.name}</span>
                  <span className="text-[13px] uppercase tracking-[0.16em] text-muted">{language.level}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-sm text-[13.5px] leading-relaxed text-muted">
              Internal communications, policy drafting and employee conversations, in the language each person is most
              comfortable in.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
