'use client'

import { Check } from 'lucide-react'
import { motion, viewport, fadeUp, slideFromLeft, slideFromRight, imageReveal, clipReveal, staggerContainerFast } from '@/lib/motion'

export default function SplitImageText({ config = {} }) {
  const {
    heading = '',
    content = '',
    image = '',
    secondaryImage = '',
    imagePosition = 'right',
    stats = [],
    features = [],
    label = ''
  } = config

  const imgLeft = imagePosition === 'left'

  return (
    <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            className={imgLeft ? 'order-1' : 'order-1 lg:order-2'}
            variants={imageReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {image ? (
              <div className="relative">
                <div className="overflow-hidden" style={{ borderRadius: 'var(--radius-base, 4px)' }}>
                  <img src={image} alt={heading} className="w-full aspect-[4/3] object-cover" />
                </div>
                {secondaryImage && (
                  <motion.div
                    className="absolute -bottom-8 -left-8 w-48 lg:w-56 overflow-hidden shadow-2xl hidden md:block"
                    style={{ borderRadius: 'var(--radius-base, 4px)' }}
                    initial={{ opacity: 0, scale: 0.8, x: -20 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    viewport={viewport}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                  >
                    <img src={secondaryImage} alt="" className="w-full aspect-square object-cover" />
                  </motion.div>
                )}
              </div>
            ) : (
              <div
                className="aspect-[4/3] overflow-hidden"
                style={{
                  borderRadius: 'var(--radius-base, 4px)',
                  background: 'linear-gradient(135deg, var(--color-primary, #022C42) 0%, #011520 100%)'
                }}
              />
            )}
          </motion.div>

          <div className={imgLeft ? 'order-2' : 'order-2 lg:order-1'}>
            {label && (
              <motion.div
                className="text-xs font-medium tracking-[0.15em] uppercase mb-4"
                style={{ color: 'var(--color-muted-text, #6B7280)' }}
                variants={clipReveal}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
              >
                {label}
              </motion.div>
            )}
            <motion.h2
              className="text-3xl lg:text-[2.5rem] leading-[1.2] mb-6"
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 'var(--font-weight-heading, 500)',
                color: 'var(--color-heading-text, #212529)'
              }}
              variants={imgLeft ? slideFromRight : slideFromLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              {heading}
            </motion.h2>
            <motion.div
              className="text-base leading-[1.8] mb-8 prose prose-gray max-w-none"
              style={{ color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }}
              dangerouslySetInnerHTML={{ __html: content }}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            />

            {stats?.length > 0 && (
              <motion.div
                className="flex gap-10 mb-8 pb-8 border-b"
                style={{ borderColor: 'var(--color-border, #E5E7EB)' }}
                variants={staggerContainerFast}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
              >
                {stats.map((stat, i) => (
                  <motion.div key={i} variants={fadeUp} custom={i}>
                    <div className="text-3xl font-bold" style={{ color: 'var(--color-accent, #ED8B00)', fontFamily: 'var(--font-heading)' }}>
                      {stat.value}
                    </div>
                    <div className="text-sm mt-1" style={{ color: 'var(--color-muted-text, #6B7280)' }}>{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {features?.length > 0 && (
              <motion.ul
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                variants={staggerContainerFast}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
              >
                {features.map((feature, i) => (
                  <motion.li key={i} className="flex items-start gap-3" variants={fadeUp} custom={i}>
                    <div className="w-5 h-5 mt-0.5 shrink-0 flex items-center justify-center rounded-full" style={{
                      backgroundColor: 'color-mix(in srgb, var(--color-accent, #ED8B00) 12%, transparent)'
                    }}>
                      <Check className="w-3 h-3" style={{ color: 'var(--color-accent, #ED8B00)' }} />
                    </div>
                    <span className="text-sm" style={{ color: 'var(--color-body-text, #212529)' }}>{feature}</span>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
