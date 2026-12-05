'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring, useInView } from 'framer-motion'

const ACCENT = 'var(--color-accent, #ED8B00)'
const EASE = [0.22, 1, 0.36, 1]

/**
 * Scroll-driven vertical timeline.
 * milestones: [{ year, title, description, icon? }]
 */
export default function JourneyTimeline({ milestones = [] }) {
  const trackRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 70%', 'end 60%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <div ref={trackRef} className="relative">
      {/* Track + animated progress fill */}
      <div
        className="absolute left-6 lg:left-1/2 lg:-translate-x-1/2 top-2 bottom-2 w-[3px] rounded-full"
        style={{ background: 'var(--color-border, #E5E7EB)' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute left-6 lg:left-1/2 lg:-translate-x-1/2 top-2 bottom-2 w-[3px] rounded-full origin-top"
        style={{
          scaleY: progress,
          background: `linear-gradient(to bottom, ${ACCENT}, color-mix(in srgb, ${ACCENT} 55%, #B3262B))`,
          boxShadow: `0 0 12px color-mix(in srgb, ${ACCENT} 45%, transparent)`,
        }}
        aria-hidden="true"
      />

      <ol className="relative space-y-10 lg:space-y-4">
        {milestones.map((m, i) => (
          <Milestone key={m.year + m.title} milestone={m} index={i} total={milestones.length} />
        ))}
      </ol>
    </div>
  )
}

function Milestone({ milestone, index, total }) {
  const ref = useRef(null)
  const active = useInView(ref, { amount: 0.6, margin: '0px 0px -10% 0px' })
  const isLeft = index % 2 === 0 // card on the left on desktop
  const Icon = milestone.icon
  const isLast = index === total - 1

  return (
    <li ref={ref} className="relative grid grid-cols-[48px_1fr] lg:grid-cols-[1fr_96px_1fr] items-center gap-x-4 lg:gap-x-0 lg:min-h-[220px]">
      {/* Card */}
      <motion.div
        className={`col-start-2 row-start-1 ${isLeft ? 'lg:col-start-1 lg:pr-10' : 'lg:col-start-3 lg:pl-10'}`}
        initial={{ opacity: 0, x: isLeft ? -60 : 60, y: 20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <motion.article
          className="group relative overflow-hidden bg-white p-6 lg:p-7 transition-shadow duration-500"
          style={{
            borderRadius: 'var(--radius-card, 14px)',
            border: '1px solid var(--color-border, #E5E7EB)',
          }}
          animate={{
            boxShadow: active
              ? '0 24px 50px -20px rgba(17,24,39,.25)'
              : '0 4px 14px -8px rgba(17,24,39,.12)',
            y: active ? -4 : 0,
          }}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {/* Accent edge that grows when active */}
          <motion.span
            className={`absolute top-0 left-0 h-full w-1 ${isLeft ? 'lg:left-auto lg:right-0' : ''}`}
            style={{ background: ACCENT, originY: 0 }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: active ? 1 : 0.25 }}
            transition={{ duration: 0.6, ease: EASE }}
            aria-hidden="true"
          />

          {/* Large watermark year */}
          <span
            className={`pointer-events-none absolute -bottom-6 ${isLeft ? 'lg:left-4 right-4 lg:right-auto' : 'right-4'} select-none text-[5.5rem] leading-none font-bold tracking-tighter transition-opacity duration-500`}
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'transparent',
              WebkitTextStroke: '1px color-mix(in srgb, var(--color-accent, #ED8B00) 30%, transparent)',
              opacity: active ? 1 : 0.5,
            }}
            aria-hidden="true"
          >
            {milestone.year}
          </span>

          <div className={`relative ${isLeft ? 'lg:text-right' : ''}`}>
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wider"
              style={{
                fontFamily: 'var(--font-heading)',
                color: ACCENT,
                background: 'color-mix(in srgb, var(--color-accent, #ED8B00) 12%, transparent)',
              }}
            >
              {milestone.year}
            </span>
            <h3
              className="mt-3 text-xl lg:text-[1.35rem] font-semibold"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text, #212529)' }}
            >
              {milestone.title}
            </h3>
            <p
              className="mt-2 text-[0.95rem] leading-relaxed"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--color-muted-text, #6B7280)' }}
            >
              {milestone.description}
            </p>
          </div>
        </motion.article>
      </motion.div>

      {/* Node on the line */}
      <div className="col-start-1 row-start-1 lg:col-start-2 flex justify-center self-start lg:self-center pt-5 lg:pt-0">
        <div className="relative">
          {active && (
            <motion.span
              key="pulse"
              className="absolute inset-0 rounded-full"
              style={{ background: ACCENT }}
              initial={{ scale: 1, opacity: 0.45 }}
              animate={{ scale: 2.1, opacity: 0 }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
              aria-hidden="true"
            />
          )}
          <motion.div
            className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-[3px]"
            initial={{ scale: 0, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.15 }}
            animate={{
              backgroundColor: active ? 'var(--color-accent, #ED8B00)' : '#ffffff',
              borderColor: active ? 'rgba(255,255,255,1)' : 'var(--color-accent, #ED8B00)',
              color: active ? '#ffffff' : 'var(--color-accent, #ED8B00)',
            }}
            style={{ boxShadow: '0 6px 18px -6px rgba(17,24,39,.35)' }}
          >
            {Icon ? <Icon size={20} strokeWidth={2.2} /> : <span className="text-sm font-bold">{index + 1}</span>}
          </motion.div>
        </div>
      </div>

      {/* Big year on the empty side (desktop only) */}
      <motion.div
        className={`hidden lg:flex row-start-1 ${isLeft ? 'lg:col-start-3 pl-10 justify-start' : 'lg:col-start-1 pr-10 justify-end'}`}
        initial={{ opacity: 0, x: isLeft ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        aria-hidden="true"
      >
        <div className={isLeft ? 'text-left' : 'text-right'}>
          <motion.div
            className="text-6xl xl:text-7xl font-bold tracking-tight leading-none"
            style={{ fontFamily: 'var(--font-heading)' }}
            animate={{ color: active ? 'var(--color-accent, #ED8B00)' : 'rgba(17,24,39,0.12)' }}
            transition={{ duration: 0.5 }}
          >
            {milestone.year}
          </motion.div>
          <div
            className="mt-2 text-xs font-semibold uppercase tracking-[0.25em]"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-muted-text, #6B7280)' }}
          >
            {isLast ? 'Latest' : `Milestone ${String(index + 1).padStart(2, '0')}`}
          </div>
        </div>
      </motion.div>
    </li>
  )
}
