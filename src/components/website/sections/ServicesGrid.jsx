'use client'

import Link from 'next/link'
import { Building2, Home, Route, Factory, ClipboardCheck, Hammer, Wrench, HardHat, Landmark, ArrowRight } from 'lucide-react'
import { motion, viewport, fadeUp, slideFromLeft, scaleUp, staggerContainer } from '@/lib/motion'

const iconMap = {
  Building2, Home, Route, Factory, ClipboardCheck, Hammer, Wrench, HardHat, Landmark
}

export default function ServicesGrid({ config = {}, services = [] }) {
  const { heading = 'What We Build', description = '' } = config

  if (!services.length) return null

  return (
    <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-surface, #F5F5F5)' }}>
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <motion.div
          className="max-w-2xl mb-14"
          variants={slideFromLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <h2 className="text-3xl lg:text-[2.5rem] leading-tight mb-4" style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 'var(--font-weight-heading, 500)',
            color: 'var(--color-heading-text, #212529)'
          }}>
            {heading}
          </h2>
          {description && (
            <p className="text-base leading-relaxed" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
              {description}
            </p>
          )}
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ backgroundColor: 'var(--color-border, #E5E7EB)' }}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Building2
            return (
              <motion.div key={service.id} variants={scaleUp} custom={i}>
                <Link
                  href={`/services/${service.slug}`}
                  className="block p-8 lg:p-10 transition-colors duration-300 group h-full"
                  style={{ background: 'var(--color-background, #fff)' }}
                >
                  <Icon className="w-7 h-7 mb-5" style={{ color: 'var(--color-accent, #ED8B00)' }} />
                  <h3 className="text-lg font-medium mb-3 transition-colors duration-300 group-hover:text-[var(--color-accent)]" style={{
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--color-heading-text, #212529)'
                  }}>
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-6 line-clamp-3" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                    {service.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-300 group-hover:gap-3" style={{ color: 'var(--color-accent, #ED8B00)' }}>
                    Learn more <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
