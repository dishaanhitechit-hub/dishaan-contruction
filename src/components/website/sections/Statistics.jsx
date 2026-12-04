'use client'

import { useState, useEffect } from 'react'
import { motion, useSectionReveal, scaleUp, staggerContainerSlow } from '@/lib/motion'

function AnimatedNumber({ value, animate }) {
  const [display, setDisplay] = useState('0')
  const numericPart = value.replace(/[^0-9.]/g, '')
  const prefix = value.match(/^[^0-9]*/)?.[0] || ''
  const suffix = value.replace(numericPart, '').replace(prefix, '')

  useEffect(() => {
    if (!animate) { setDisplay('0'); return }
    const target = parseFloat(numericPart) || 0
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) { current = target; clearInterval(timer) }
      setDisplay(Number.isInteger(target) ? Math.floor(current).toString() : current.toFixed(1))
    }, duration / steps)
    return () => clearInterval(timer)
  }, [animate, numericPart])

  return <span>{prefix}{display}{suffix}</span>
}

export default function Statistics({ config = {} }) {
  const { ref, isInView } = useSectionReveal(0.2)
  const { stats = [] } = config

  if (!stats.length) return null

  return (
    <section ref={ref} className="py-16" style={{ background: 'var(--color-background, #fff)' }}>
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4"
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          {stats.map((stat, i) => (
            <motion.div key={i} variants={scaleUp} custom={i} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold mb-1 tabular-nums" style={{
                fontFamily: 'var(--font-heading)',
                color: 'var(--color-accent, #ED8B00)'
              }}>
                <AnimatedNumber value={stat.value} animate={isInView} />
              </div>
              <div className="text-xs" style={{ color: 'var(--color-muted-text, #6B7280)' }}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
