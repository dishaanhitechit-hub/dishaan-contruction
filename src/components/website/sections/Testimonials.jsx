'use client'

import { useState } from 'react'
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { motion, AnimatePresence, viewport, blurIn, scaleFromCenter } from '@/lib/motion'

export default function Testimonials({ config = {}, testimonials = [] }) {
  const [current, setCurrent] = useState(0)

  const { heading = 'What Our Clients Say' } = config

  if (!testimonials.length) return null

  const next = () => setCurrent(i => (i + 1) % testimonials.length)
  const prev = () => setCurrent(i => (i - 1 + testimonials.length) % testimonials.length)
  const t = testimonials[current]

  return (
    <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-surface, #F5F5F5)' }}>
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          variants={blurIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <h2 className="text-3xl lg:text-[2.5rem] leading-tight" style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 'var(--font-weight-heading, 500)',
            color: 'var(--color-heading-text, #212529)'
          }}>
            {heading}
          </h2>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto text-center"
          variants={scaleFromCenter}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <Quote className="w-10 h-10 mx-auto mb-8 opacity-15" style={{ color: 'var(--color-accent)' }} />

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current}
              initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(4px)' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-xl lg:text-2xl leading-relaxed mb-8"
              style={{ color: 'var(--color-heading-text, #212529)', fontFamily: 'var(--font-heading)', fontWeight: 400 }}
            >
              &ldquo;{t.content}&rdquo;
            </motion.blockquote>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-1 mb-4">
            {Array.from({ length: t.rating || 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" style={{ color: 'var(--color-accent, #ED8B00)' }} />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="font-medium" style={{ color: 'var(--color-heading-text)', fontFamily: 'var(--font-heading)' }}>
                {t.author}
              </div>
              {(t.role || t.company) && (
                <div className="text-sm mt-1" style={{ color: 'var(--color-muted-text)' }}>
                  {[t.role, t.company].filter(Boolean).join(', ')}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {testimonials.length > 1 && (
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={prev}
                className="w-10 h-10 flex items-center justify-center border transition-colors duration-200 hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-white"
                style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base, 4px)' }}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm tabular-nums" style={{ color: 'var(--color-muted-text)' }}>
                {current + 1} / {testimonials.length}
              </span>
              <button
                onClick={next}
                className="w-10 h-10 flex items-center justify-center border transition-colors duration-200 hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-white"
                style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base, 4px)' }}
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
