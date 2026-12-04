'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

function AnimatedNumber({ value, inView }) {
  const [display, setDisplay] = useState('0')
  const numericPart = value.replace(/[^0-9.]/g, '')
  const prefix = value.match(/^[^0-9]*/)?.[0] || ''
  const suffix = value.replace(numericPart, '').replace(prefix, '')

  useEffect(() => {
    if (!inView) return
    const target = parseFloat(numericPart) || 0
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        current = target
        clearInterval(timer)
      }
      setDisplay(Number.isInteger(target) ? Math.floor(current).toString() : current.toFixed(1))
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, numericPart])

  return <span>{prefix}{display}{suffix}</span>
}

export default function Statistics({ config = {} }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const {
    heading = '',
    stats = [],
    background = 'dark'
  } = config

  const isDark = background === 'dark'

  if (!stats.length) return null

  return (
    <section
      ref={ref}
      className={`py-20 lg:py-24 ${isDark ? 'bg-[var(--color-primary,#2D2D2D)]' : ''}`}
      style={!isDark ? { background: 'var(--color-surface, #F9FAFB)' } : {}}
    >
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        {heading && (
          <motion.h2
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className={`text-2xl lg:text-3xl font-bold text-center mb-16 ${isDark ? 'text-white' : ''}`}
            style={{
              fontFamily: 'var(--font-heading)',
              ...(!isDark ? { color: 'var(--color-heading-text)' } : {})
            }}
          >
            {heading}
          </motion.h2>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`text-center ${i > 0 ? 'lg:border-l' : ''}`}
              style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'var(--color-border, #E5E7EB)' }}
            >
              <div className={`text-4xl lg:text-5xl font-bold mb-2 tabular-nums ${isDark ? 'text-white' : ''}`} style={{
                fontFamily: 'var(--font-heading)',
                ...(!isDark ? { color: 'var(--color-accent, #D97706)' } : {})
              }}>
                <AnimatedNumber value={stat.value} inView={inView} />
              </div>
              <div className={`text-sm ${isDark ? 'text-white/50' : ''}`} style={{
                ...(!isDark ? { color: 'var(--color-muted-text)' } : {})
              }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
