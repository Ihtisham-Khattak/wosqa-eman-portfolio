import { motion } from 'motion/react'
import { Link } from 'react-router'

import type { Initiative } from '../../data/site'
import { Reveal } from './motion'

export function InitiativeCard({ initiative, index = 0 }: { initiative: Initiative; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.8, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={initiative.size === 'large' ? 'md:col-span-2' : 'md:col-span-1'}
    >
      <Reveal>
        <Link
          to={`/initiatives/${initiative.slug}`}
          className="group glass flex h-full flex-col justify-between gap-6 rounded-card p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] sm:p-7"
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] uppercase tracking-[0.2em] text-accent">{initiative.category}</span>
              <span className="text-[12px] tabular-nums text-faint">{initiative.year}</span>
            </div>
            <h3 className={initiative.size === 'large' ? 'font-display mt-5 text-[30px] sm:text-[40px]' : 'font-display mt-5 text-[26px] sm:text-[30px]'}>
              {initiative.title}
            </h3>
            <p className="mt-3 max-w-xl text-pretty text-[15px] leading-relaxed text-muted">{initiative.summary}</p>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
            <span className="text-[13px] text-faint">{initiative.company}</span>
            <span className="inline-flex items-center gap-1.5 text-[13px] text-accent transition-transform duration-500 group-hover:translate-x-0.5">
              Read the detail
            </span>
          </div>
        </Link>
      </Reveal>
    </motion.div>
  )
}
