'use client'

import { motion, viewport, fadeIn, fadeUp, staggerContainerFast } from '@/lib/motion'

export default function ClientLogos({ config = {}, clients = [] }) {
  const { heading = 'Trusted By' } = config

  if (!clients.length) return null

  return (
    <section className="py-16 overflow-hidden" style={{ background: 'var(--color-background)' }}>
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        {heading && (
          <motion.p
            className="text-center text-xs font-medium tracking-[0.15em] uppercase mb-10"
            style={{ color: 'var(--color-muted-text)' }}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {heading}
          </motion.p>
        )}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-10 lg:gap-16"
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {clients.map((client, i) => (
            <motion.div
              key={client.id}
              variants={fadeIn}
              custom={i}
              className="h-10 opacity-40 hover:opacity-100 transition-opacity duration-300"
            >
              {client.logo ? (
                <img src={client.logo} alt={client.name} className="h-full w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300" />
              ) : (
                <div className="h-full px-4 flex items-center text-sm font-medium" style={{ color: 'var(--color-muted-text)' }}>
                  {client.name}
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
