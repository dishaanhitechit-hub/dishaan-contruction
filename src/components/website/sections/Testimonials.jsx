'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react'

export default function Testimonials({ config = {}, testimonials = [] }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [current, setCurrent] = useState(0)

  const { heading = 'What Our Clients Say' } = config

  if (!testimonials.length) return null

  const next = () => setCurrent(i => (i + 1) % testimonials.length)
  const prev = () => setCurrent(i => (i - 1 + testimonials.length) % testimonials.length)
  const t = testimonials[current]

  return (
    <section ref={ref} className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-surface, #F9FAFB)' }}>
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6 mx-auto" />
          <h2 className="text-3xl lg:text-4xl font-bold" style={{
            fontFamily: 'var(--font-heading)',
            color: 'var(--color-heading-text, #111827)'
          }}>
            {heading}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto text-center"
        >
          <Quote className="w-10 h-10 mx-auto mb-8 opacity-20" style={{ color: 'var(--color-accent)' }} />

          <blockquote
            className="text-xl lg:text-2xl leading-relaxed mb-8"
            style={{ color: 'var(--color-heading-text, #111827)', fontFamily: 'var(--font-heading)' }}
          >
            &ldquo;{t.content}&rdquo;
          </blockquote>

          <div className="flex items-center justify-center gap-1 mb-4">
            {Array.from({ length: t.rating || 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" style={{ color: 'var(--color-accent, #D97706)' }} />
            ))}
          </div>

          <div className="font-semibold" style={{ color: 'var(--color-heading-text)', fontFamily: 'var(--font-heading)' }}>
            {t.author}
          </div>
          {(t.role || t.company) && (
            <div className="text-sm mt-1" style={{ color: 'var(--color-muted-text)' }}>
              {[t.role, t.company].filter(Boolean).join(', ')}
            </div>
          )}

          {/* Navigation */}
          {testimonials.length > 1 && (
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={prev}
                className="w-10 h-10 flex items-center justify-center border transition-colors hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-white"
                style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm tabular-nums" style={{ color: 'var(--color-muted-text)' }}>
                {current + 1} / {testimonials.length}
              </span>
              <button
                onClick={next}
                className="w-10 h-10 flex items-center justify-center border transition-colors hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-white"
                style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
