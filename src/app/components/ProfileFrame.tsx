import { motion } from 'motion/react'

import { site } from '../../data/site'
import { cx } from '../lib/cx'

/**
 * The hero portrait slot. No professional photograph was supplied with the
 * resume, so this renders a monogram plate rather than a stock image of a
 * stranger. Drop a real photo in and point `site.photo` at it to switch over.
 */
export function ProfileFrame({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cx('relative', className)}
    >
      <div className="glass relative overflow-hidden rounded-image">
        <div className="relative aspect-[4/5] w-full">
          {site.photo ? (
            <img src={site.photo} alt={site.name} className="size-full object-cover" />
          ) : (
            <div className="absolute inset-0 grid place-items-center">
              <div aria-hidden className="absolute inset-0 opacity-70">
                <div className="absolute -right-10 -top-16 size-64 rounded-full bg-[radial-gradient(closest-side,rgb(196_154_108/0.35),transparent)] blur-2xl" />
                <div className="absolute bottom-[-20%] left-[-10%] size-72 rounded-full bg-[radial-gradient(closest-side,rgb(245_241_234/0.14),transparent)] blur-3xl" />
              </div>
              <div className="relative flex flex-col items-center gap-6 px-8 text-center">
                <span className="font-display text-[clamp(64px,10vw,104px)] leading-none text-accent">
                  {site.initials}
                </span>
                <span className="h-px w-14 bg-accent/50" />
                <span className="text-[12px] uppercase tracking-[0.28em] text-muted">HR Manager</span>
              </div>
            </div>
          )}
          <div aria-hidden className="pointer-events-none absolute inset-0 rounded-image gold-ring" />
          <div aria-hidden className="grain pointer-events-none absolute inset-0 opacity-40" />
        </div>
      </div>

      <div className="glass absolute -bottom-6 left-5 right-5 rounded-card px-5 py-4 sm:left-6 sm:right-auto">
        <p className="text-[11px] uppercase tracking-[0.2em] text-faint">Currently</p>
        <p className="mt-1 text-[14px] font-medium">
          HR Manager, <span className="text-accent">Nextpak Agile Solutions</span>
        </p>
      </div>
    </motion.div>
  )
}
