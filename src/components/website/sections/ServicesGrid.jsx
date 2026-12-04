'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Building2, Home, Route, Factory, ClipboardCheck, Hammer, Wrench, HardHat, Landmark } from 'lucide-react'

const iconMap = {
  Building2, Home, Route, Factory, ClipboardCheck, Hammer, Wrench, HardHat, Landmark
}

export default function ServicesGrid({ config = {}, services = [] }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const { heading = 'What We Build', description = '' } = config

  return (
    <section ref={ref} className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-surface, #F9FAFB)' }}>
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{
            fontFamily: 'var(--font-heading)',
            color: 'var(--color-heading-text, #111827)'
          }}>
            {heading}
          </h2>
          {description && (
            <p className="text-base" style={{ color: 'var(--color-muted-text, #9CA3AF)' }}>
              {description}
            </p>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--color-border,#E5E7EB)]">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Building2
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="block p-8 lg:p-10 bg-[var(--color-background,#fff)] hover:bg-[var(--color-surface,#F9FAFB)] transition-colors group h-full"
                >
                  <Icon className="w-8 h-8 mb-6" style={{ color: 'var(--color-accent, #D97706)' }} />
                  <h3 className="text-lg font-semibold mb-3 group-hover:text-[var(--color-accent)] transition-colors" style={{
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--color-heading-text, #111827)'
                  }}>
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--color-muted-text, #9CA3AF)' }}>
                    {service.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all" style={{ color: 'var(--color-accent, #D97706)' }}>
                    Learn more <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
