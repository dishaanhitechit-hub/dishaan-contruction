'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Check } from 'lucide-react'

export default function SplitImageText({ config = {} }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const {
    heading = '',
    content = '',
    image = '',
    imagePosition = 'right',
    stats = [],
    features = []
  } = config

  const imgLeft = imagePosition === 'left'

  return (
    <section ref={ref} className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className={imgLeft ? 'order-1' : 'order-1 lg:order-2'}
          >
            {image ? (
              <div className="relative aspect-[4/3] overflow-hidden" style={{ borderRadius: 'var(--radius-base, 2px)' }}>
                <img src={image} alt={heading} className="w-full h-full object-cover" />
              </div>
            ) : (
              <div
                className="relative aspect-[4/3] overflow-hidden"
                style={{
                  borderRadius: 'var(--radius-base, 2px)',
                  background: 'linear-gradient(135deg, #2D2D2D 0%, #1a1a1a 100%)'
                }}
              >
                <div className="absolute inset-0 opacity-[0.04]" style={{
                  backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.1) 75%, transparent 75%)',
                  backgroundSize: '40px 40px'
                }} />
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className={imgLeft ? 'order-2' : 'order-2 lg:order-1'}
          >
            <h2 className="text-3xl lg:text-[2.5rem] font-bold mb-6 leading-tight" style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 'var(--font-weight-heading, 700)',
              color: 'var(--color-heading-text, #111827)'
            }}>
              {heading}
            </h2>
            <div
              className="text-base leading-[1.75] mb-8 prose prose-gray max-w-none"
              style={{ color: 'var(--color-body-text, #374151)', fontFamily: 'var(--font-body)' }}
              dangerouslySetInnerHTML={{ __html: content }}
            />

            {stats?.length > 0 && (
              <div className="flex gap-10 mb-8 pb-8 border-b" style={{ borderColor: 'var(--color-border, #E5E7EB)' }}>
                {stats.map((stat, i) => (
                  <div key={i}>
                    <div className="text-3xl font-bold" style={{ color: 'var(--color-accent, #D97706)', fontFamily: 'var(--font-heading)' }}>
                      {stat.value}
                    </div>
                    <div className="text-sm mt-1" style={{ color: 'var(--color-muted-text, #9CA3AF)' }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {features?.length > 0 && (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 mt-0.5 shrink-0 flex items-center justify-center" style={{
                      backgroundColor: 'color-mix(in srgb, var(--color-accent, #D97706) 12%, transparent)',
                      borderRadius: '50%'
                    }}>
                      <Check className="w-3 h-3" style={{ color: 'var(--color-accent, #D97706)' }} />
                    </div>
                    <span className="text-sm" style={{ color: 'var(--color-body-text, #374151)' }}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
