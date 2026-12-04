'use client'

import { useRef, useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

export default function HeroVideo({ config = {} }) {
  const videoRef = useRef(null)
  const [videoLoaded, setVideoLoaded] = useState(false)

  const {
    headline = 'Building Tomorrow\'s Infrastructure Today',
    description = '',
    primaryCta = { text: 'View Our Projects', href: '/projects' },
    secondaryCta = { text: 'Get In Touch', href: '/contact' },
    overlayOpacity = 0.55,
    heroHeight = '100vh',
    contentAlignment = 'left',
    videoUrl = '',
    posterImage = ''
  } = config

  useEffect(() => {
    if (videoRef.current && videoUrl) {
      videoRef.current.play().catch(() => {})
    }
  }, [videoUrl])

  const alignmentClasses = {
    left: 'items-start text-left',
    center: 'items-center text-center',
    right: 'items-end text-right'
  }

  return (
    <section className="relative overflow-hidden" style={{ height: heroHeight, minHeight: '600px' }}>
      {/* Video / Fallback Background */}
      {videoUrl ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={posterImage || undefined}
          onLoadedData={() => setVideoLoaded(true)}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background: posterImage
              ? `url(${posterImage}) center/cover no-repeat`
              : 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'
          }}
        />
      )}

      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
      />

      {/* Architectural Grid Detail */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '80px 80px'
      }} />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className={`flex flex-col ${alignmentClasses[contentAlignment] || alignmentClasses.left} max-w-3xl`}
          >
            {/* Accent Line */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '64px' }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="h-[3px] bg-[var(--color-accent,#D97706)] mb-8"
            />

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6"
              style={{ fontFamily: 'var(--font-heading)', fontWeight: 'var(--font-weight-heading, 700)' }}
            >
              {headline}
            </motion.h1>

            {description && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-lg sm:text-xl text-white/70 leading-relaxed mb-10 max-w-2xl"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {description}
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-wrap gap-4"
            >
              {primaryCta?.text && (
                <Link
                  href={primaryCta.href || '/projects'}
                  className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium bg-[var(--color-accent,#D97706)] text-white hover:opacity-90 transition-all"
                  style={{ borderRadius: 'var(--radius-button, 4px)' }}
                >
                  {primaryCta.text}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              {secondaryCta?.text && (
                <Link
                  href={secondaryCta.href || '/contact'}
                  className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium border border-white/30 text-white hover:bg-white/10 transition-all"
                  style={{ borderRadius: 'var(--radius-button, 4px)' }}
                >
                  {secondaryCta.text}
                </Link>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-background,#fff)] to-transparent" />
    </section>
  )
}
