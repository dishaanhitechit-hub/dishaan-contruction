'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { motion, viewport, clipReveal, fadeUp } from '@/lib/motion'

export default function CtaBanner({ config = {} }) {
  const {
    heading = 'Ready to Start Your Next Project?',
    description = '',
    primaryCta = { text: 'Contact Us', href: '/contact' },
    secondaryCta = null,
    backgroundImage = ''
  } = config

  return (
    <section className="relative py-[var(--section-spacing,100px)] overflow-hidden">
      {backgroundImage ? (
        <>
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${backgroundImage})` }} />
          <div className="absolute inset-0" style={{ background: 'rgba(2, 44, 66, 0.85)' }} />
        </>
      ) : (
        <div className="absolute inset-0" style={{ background: 'var(--color-primary, #022C42)' }} />
      )}

      <div className="relative z-10 mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            className="text-3xl lg:text-[2.75rem] leading-tight text-white mb-6"
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 'var(--font-weight-heading, 500)'
            }}
            variants={clipReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {heading}
          </motion.h2>
          {description && (
            <motion.p
              className="text-base text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed"
              style={{ fontFamily: 'var(--font-body)' }}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              {description}
            </motion.p>
          )}
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            {primaryCta?.text && (
              <Link
                href={primaryCta.href || '/contact'}
                className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:brightness-110"
                style={{ backgroundColor: 'var(--color-accent, #ED8B00)', borderRadius: 'var(--radius-button, 4px)' }}
              >
                {primaryCta.text}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            {secondaryCta?.text && (
              <Link
                href={secondaryCta.href || '/services'}
                className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-medium border border-white/30 text-white hover:bg-white/10 transition-colors duration-300"
                style={{ borderRadius: 'var(--radius-button, 4px)' }}
              >
                {secondaryCta.text}
              </Link>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
