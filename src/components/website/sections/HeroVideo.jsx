'use client'

import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'
import { FALLBACK_HERO_VIDEO, FALLBACK_HERO_POSTER } from '@/config/fallbacks'
import { motion } from '@/lib/motion'
import HeroLoader from '@/components/website/HeroLoader'

export default function HeroVideo({ config = {} }) {
  const videoRef = useRef(null)
  const [videoFailed, setVideoFailed] = useState(false)
  const [videoReady, setVideoReady] = useState(false)

  const {
    headline = 'Building India\'s Critical Infrastructure for a Connected Future',
    description = '',
    primaryCta = { text: 'View Our Projects', href: '/projects' },
    secondaryCta = { text: 'Get In Touch', href: '/contact' },
    overlayOpacity = 0.4,
    heroHeight = '100vh',
    videoUrl = '',
    posterImage = ''
  } = config

  const resolvedVideo = videoUrl || FALLBACK_HERO_VIDEO
  const resolvedPoster = posterImage || FALLBACK_HERO_POSTER

  useEffect(() => {
    const video = videoRef.current
    if (!video || !resolvedVideo) return
    // The video may already be playing before hydration finished
    if (video.readyState >= 3 && !video.paused) setVideoReady(true)
    video.play().catch(() => {})
  }, [resolvedVideo])

  const showVideo = resolvedVideo && !videoFailed

  const words = headline.split(' ')

  return (
    <section className="relative overflow-hidden" style={{ height: heroHeight, minHeight: '600px', background: 'var(--color-primary, #022C42)' }}>
      <HeroLoader ready={!showVideo || videoReady} />
      {showVideo ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={resolvedPoster}
          onPlaying={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={resolvedVideo} type="video/mp4" onError={() => setVideoFailed(true)} />
        </video>
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${resolvedPoster})` }}
        />
      )}

      <div className="absolute inset-0" style={{ background: `rgba(0,0,0,${overlayOpacity})` }} />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.h1
          className="max-w-5xl text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.15] text-white mb-8 flex flex-wrap justify-center gap-x-[0.3em]"
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 'var(--font-weight-heading, 500)',
            fontStyle: 'italic'
          }}
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04, delayChildren: 0.3 } } }}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
                visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {description && (
          <motion.p
            className="max-w-2xl text-sm sm:text-base text-white/70 leading-relaxed mb-10"
            style={{ fontFamily: 'var(--font-body)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
          >
            {description}
          </motion.p>
        )}

        {(primaryCta?.text || secondaryCta?.text) && (
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.1 }}
          >
            {primaryCta?.text && (
              <Link
                href={primaryCta.href || '/projects'}
                className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-medium bg-[var(--color-accent,#ED8B00)] text-white transition-all duration-300 hover:brightness-110"
                style={{ borderRadius: 'var(--radius-button, 4px)' }}
              >
                {primaryCta.text}
              </Link>
            )}
            {secondaryCta?.text && (
              <Link
                href={secondaryCta.href || '/contact'}
                className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-medium border border-white/30 text-white transition-all duration-300 hover:bg-white/10"
                style={{ borderRadius: 'var(--radius-button, 4px)' }}
              >
                {secondaryCta.text}
              </Link>
            )}
          </motion.div>
        )}
      </div>
    </section>
  )
}
