'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

export default function CtaBanner({ config = {} }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const {
    heading = 'Ready to Start Your Next Project?',
    description = '',
    primaryCta = { text: 'Contact Us', href: '/contact' },
    secondaryCta = null,
    background = 'primary'
  } = config

  return (
    <section
      ref={ref}
      className="py-[var(--section-spacing,96px)]"
      style={{
        background: background === 'primary'
          ? 'var(--color-primary, #2D2D2D)'
          : background === 'accent'
            ? 'var(--color-accent, #D97706)'
            : 'var(--color-primary, #2D2D2D)'
      }}
    >
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            {heading}
          </h2>
          {description && (
            <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto">
              {description}
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-4">
            {primaryCta?.text && (
              <Link
                href={primaryCta.href || '/contact'}
                className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium bg-white text-[var(--color-primary,#2D2D2D)] hover:bg-white/90 transition-colors"
                style={{ borderRadius: 'var(--radius-button, 4px)' }}
              >
                {primaryCta.text}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            {secondaryCta?.text && (
              <Link
                href={secondaryCta.href || '/services'}
                className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium border border-white/30 text-white hover:bg-white/10 transition-colors"
                style={{ borderRadius: 'var(--radius-button, 4px)' }}
              >
                {secondaryCta.text}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
