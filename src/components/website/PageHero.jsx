'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { motion } from '@/lib/motion'

export default function PageHero({ title, description, backLink, backLabel, children }) {
  return (
    <section className="relative pt-36 pb-20 overflow-hidden" style={{ background: 'var(--color-primary, #022C42)' }}>
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />
      <div className="relative mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        {backLink && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={backLink}
              className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm mb-6 transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" /> {backLabel || 'Back'}
            </Link>
          </motion.div>
        )}
        <motion.h1
          className="text-4xl lg:text-[3.25rem] leading-[1.15] text-white mb-4"
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 'var(--font-weight-heading, 500)',
          }}
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            className="text-base lg:text-lg text-white/50 max-w-2xl leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          >
            {description}
          </motion.p>
        )}
        {children && (
          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  )
}
