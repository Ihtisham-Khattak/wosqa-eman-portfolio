import { ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router'

import { site } from '../../data/site'
import { LinkedInIcon } from './icons'
import { Lines, Magnetic, Reveal } from './motion'
import { useLocalTime } from './Nav'

export function Footer() {
  const time = useLocalTime()

  return (
    <footer id="contact" className="mt-28 scroll-mt-24 border-t border-line sm:mt-36">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-accent">Contact</p>
            <Lines
              as="h2"
              className="font-display mt-5 text-balance text-[clamp(38px,5.6vw,68px)]"
              lines={['Let’s connect and', 'explore opportunities', <>to <span className="text-accent">grow together</span>.</>]}
            />
            <Reveal delay={0.15} className="mt-7 max-w-md text-pretty text-[16px] leading-relaxed text-muted">
              <p>
                I am open to HR Manager, HR Generalist and Talent Acquisition roles on remote, hybrid or onsite
                terms. If you are building a team and want the people side handled properly, my inbox is open.
              </p>
            </Reveal>

            <Reveal delay={0.25} className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex h-13 items-center gap-2 rounded-[12px] bg-accent px-6 text-[15px] font-medium text-bg transition-colors hover:bg-accent-soft"
                >
                  <Mail className="size-4" />
                  Email me
                </a>
              </Magnetic>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-13 items-center gap-2 rounded-[12px] border border-line-strong px-6 text-[15px] text-fg transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedInIcon className="size-4" />
                Connect on LinkedIn
              </a>
              <a
                href={site.resume}
                download
                className="inline-flex h-13 items-center gap-2 rounded-[12px] px-3 text-[15px] text-muted transition-colors hover:text-fg"
              >
                <Download className="size-4" />
                Resume
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="glass rounded-card p-2">
              <ul className="divide-y divide-line">
                {[
                  { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
                  { icon: Phone, label: 'Phone', value: site.phone, href: `tel:${site.phoneHref}` },
                  {
                    icon: LinkedInIcon,
                    label: 'LinkedIn',
                    value: '/in/wosqa-eman-hussain',
                    href: site.linkedin,
                    external: true,
                  },
                  { icon: MapPin, label: 'Location', value: site.location },
                ].map((row) => {
                  const Icon = row.icon
                  const inner = (
                    <>
                      <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-line bg-fg/[0.04] text-accent">
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] uppercase tracking-[0.18em] text-faint">{row.label}</span>
                        <span className="mt-1 block truncate text-[15px]">{row.value}</span>
                      </span>
                      {row.href && <ArrowUpRight className="size-4 shrink-0 text-faint transition-colors group-hover:text-accent" />}
                    </>
                  )
                  return (
                    <li key={row.label}>
                      {row.href ? (
                        <a
                          href={row.href}
                          target={row.external ? '_blank' : undefined}
                          rel={row.external ? 'noreferrer noopener' : undefined}
                          className="group flex items-center gap-4 px-4 py-4 transition-colors hover:bg-fg/[0.03]"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 px-4 py-4">{inner}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
              <div className="flex items-center justify-between gap-4 px-4 py-4">
                <span className="text-[12px] text-faint">{site.availability}</span>
                <span className="size-2 rounded-full bg-accent shadow-[0_0_0_4px_rgb(196_154_108/0.16)]" aria-hidden />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-line pt-8 text-[13px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.role}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/about" className="link-draw transition-colors hover:text-fg">
              About
            </Link>
            <span className="tabular-nums">
              {site.location.split(' / ')[0]}, {time}
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
