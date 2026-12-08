import { AnimatePresence, motion } from 'motion/react'
import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { site } from '../../data/site'
import { cx } from '../lib/cx'

export function useLocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () =>
      setTime(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: site.timezone }).format(new Date()))
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

const links = [
  { to: '/about', label: 'About' },
  { to: '/#expertise', label: 'Expertise' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#initiatives', label: 'Initiatives' },
  { to: '/#contact', label: 'Contact' },
]

export function Nav() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname, location.hash])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const item = (to: string, label: string) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) =>
        cx(
          'link-draw text-[13.5px] transition-colors',
          isActive && to === '/about' ? 'text-fg' : 'text-muted hover:text-fg',
        )
      }
    >
      {label}
    </NavLink>
  )

  return (
    <>
      <header
        className={cx(
          'fixed inset-x-0 top-0 z-40 transition-colors duration-500',
          scrolled ? 'border-b border-line/80 bg-bg/70 backdrop-blur-xl' : 'border-b border-transparent',
        )}
      >
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-[10px] border border-accent/40 bg-accent/10 text-[13px] font-medium text-accent">
              {site.initials}
            </span>
            <span className="leading-tight">
              <span className="block text-[14.5px] font-medium">{site.name}</span>
              <span className="hidden text-[11.5px] tracking-[0.06em] text-faint sm:block">HR Manager</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {links.map((l) => item(l.to, l.label))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.resume}
              download
              className="hidden h-10 items-center gap-2 rounded-[11px] bg-accent px-4 text-[13px] font-medium text-bg transition-colors hover:bg-accent-soft sm:inline-flex"
            >
              <Download className="size-3.5" />
              Download CV
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-10 place-items-center rounded-[11px] border border-line-strong text-muted transition-colors hover:text-fg md:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 bg-bg/95 px-5 pb-10 pt-24 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className="border-b border-line py-5 font-display text-[30px] text-fg/90 transition-colors hover:text-accent"
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
            <a
              href={site.resume}
              download
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-[12px] bg-accent px-5 text-[14px] font-medium text-bg"
            >
              <Download className="size-4" />
              Download CV
            </a>
            <div className="mt-8 flex flex-col gap-2 text-[14px] text-muted">
              <a href={`mailto:${site.email}`} className="link-draw w-fit">
                {site.email}
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer noopener" className="link-draw w-fit">
                LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
