'use client'

import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { FALLBACK_HERO_VIDEO, FALLBACK_HERO_POSTER } from '@/config/fallbacks'

export default function HeroVideo({ config = {} }) {
  const videoRef = useRef(null)
  const [videoFailed, setVideoFailed] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const {
    headline = 'Building Tomorrow\'s Infrastructure Today',
    description = '',
    primaryCta = { text: 'Explore Our Projects', href: '/projects' },
    secondaryCta = { text: 'About Our Company', href: '/about' },
    overlayOpacity = 0.5,
    heroHeight = '92vh',
    contentAlignment = 'left',
    videoUrl = '',
    posterImage = ''
  } = config

  const resolvedVideo = videoUrl || FALLBACK_HERO_VIDEO
  const resolvedPoster = posterImage || FALLBACK_HERO_POSTER

  useEffect(() => {
    if (videoRef.current && resolvedVideo && !prefersReducedMotion) {
      videoRef.current.play().catch(() => {})
    }
  }, [resolvedVideo, prefersReducedMotion])

  function handleVideoError() {
    setVideoFailed(true)
  }

  const showVideo = resolvedVideo && !videoFailed && !prefersReducedMotion

  return (
    <section className="relative overflow-hidden bg-[#111]" style={{ height: heroHeight, minHeight: '600px' }}>
      {showVideo ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={resolvedPoster}
          onError={handleVideoError}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={resolvedVideo} type="video/mp4" />
        </video>
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${resolvedPoster})`,
          }}
        />
      )}

      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, rgba(0,0,0,${overlayOpacity * 0.6}) 0%, rgba(0,0,0,${overlayOpacity}) 50%, rgba(0,0,0,${overlayOpacity * 0.9}) 100%)`
        }}
      />

      <div className="relative z-10 h-full flex items-end pb-20 lg:pb-28">
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8 w-full">
          <div className={`max-w-3xl ${contentAlignment === 'center' ? 'mx-auto text-center' : ''}`}>
            <motion.h1
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-[2.25rem] sm:text-5xl lg:text-[3.75rem] xl:text-7xl font-bold text-white leading-[1.08] tracking-[-0.02em] mb-6"
              style={{ fontFamily: 'var(--font-heading)', fontWeight: 'var(--font-weight-heading, 700)' }}
            >
              {headline}
            </motion.h1>

            {description && (
              <motion.p
                initial={prefersReducedMotion ? {} : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="text-base sm:text-lg text-white/65 leading-relaxed mb-10 max-w-xl"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {description}
              </motion.p>
            )}

            <motion.div
              initial={prefersReducedMotion ? {} : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className={`flex flex-wrap gap-4 ${contentAlignment === 'center' ? 'justify-center' : ''}`}
            >
              {primaryCta?.text && (
                <Link
                  href={primaryCta.href || '/projects'}
                  className="inline-flex items-center gap-3 px-8 py-4 text-sm font-medium bg-[var(--color-accent,#D97706)] text-white transition-all duration-300 hover:brightness-110"
                  style={{ borderRadius: 'var(--radius-button, 2px)' }}
                >
                  {primaryCta.text}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              {secondaryCta?.text && (
                <Link
                  href={secondaryCta.href || '/about'}
                  className="inline-flex items-center gap-3 px-8 py-4 text-sm font-medium border border-white/25 text-white transition-all duration-300 hover:bg-white/10 hover:border-white/40"
                  style={{ borderRadius: 'var(--radius-button, 2px)' }}
                >
                  {secondaryCta.text}
                </Link>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  )
}
