'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function ClientLogos({ config = {}, clients = [] }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const { heading = 'Trusted By' } = config

  if (!clients.length) return null

  return (
    <section ref={ref} className="py-16" style={{ background: 'var(--color-background)' }}>
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        {heading && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-center text-sm uppercase tracking-widest mb-10"
            style={{ color: 'var(--color-muted-text)' }}
          >
            {heading}
          </motion.p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-16">
          {clients.map((client, i) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 0.5 } : {}}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="h-10 transition-opacity"
            >
              {client.logo ? (
                <img src={client.logo} alt={client.name} className="h-full w-auto object-contain grayscale hover:grayscale-0 transition-all" />
              ) : (
                <div className="h-full px-4 flex items-center text-sm font-medium" style={{ color: 'var(--color-muted-text)' }}>
                  {client.name}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
