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
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${imgLeft ? '' : ''}`}>
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: imgLeft ? -40 : 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`${imgLeft ? 'order-1' : 'order-1 lg:order-2'}`}
          >
            {image ? (
              <div className="relative aspect-[4/3] overflow-hidden" style={{ borderRadius: 'var(--radius-base, 4px)' }}>
                <img src={image} alt={heading} className="w-full h-full object-cover" />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/5" style={{ borderRadius: 'var(--radius-base, 4px)' }} />
              </div>
            ) : (
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900" style={{ borderRadius: 'var(--radius-base, 4px)' }}>
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,0.1) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.1) 75%, transparent 75%)',
                  backgroundSize: '40px 40px'
                }} />
                <div className="absolute inset-0 flex items-center justify-center text-white/20 text-sm">
                  Image placeholder
                </div>
              </div>
            )}
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: imgLeft ? 40 : -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={`${imgLeft ? 'order-2' : 'order-2 lg:order-1'}`}
          >
            <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight" style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 'var(--font-weight-heading, 700)',
              color: 'var(--color-heading-text, #111827)'
            }}>
              {heading}
            </h2>
            <div
              className="text-base leading-relaxed mb-8 prose prose-gray max-w-none"
              style={{ color: 'var(--color-body-text, #374151)', fontFamily: 'var(--font-body)' }}
              dangerouslySetInnerHTML={{ __html: content }}
            />

            {/* Stats Row */}
            {stats?.length > 0 && (
              <div className="flex gap-10 mb-8">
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

            {/* Features List */}
            {features?.length > 0 && (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 mt-0.5 shrink-0 flex items-center justify-center bg-[var(--color-accent,#D97706)]/10" style={{ borderRadius: '50%' }}>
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
