'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'

export default function ProjectShowcase({ config = {}, projects = [] }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const { heading = 'Featured Work', description = '' } = config

  if (!projects.length) return null

  return (
    <section ref={ref} className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <div className="flex items-end justify-between mb-14">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <h2 className="text-3xl lg:text-[2.5rem] font-bold mb-4" style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-heading-text, #111827)'
            }}>
              {heading}
            </h2>
            {description && (
              <p className="leading-relaxed" style={{ color: 'var(--color-muted-text, #9CA3AF)' }}>{description}</p>
            )}
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block"
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-300 hover:gap-3"
              style={{ color: 'var(--color-accent, #D97706)' }}
            >
              View all projects <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {projects.length >= 3 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-7"
            >
              <ProjectCard project={projects[0]} large />
            </motion.div>
            <div className="lg:col-span-5 flex flex-col gap-5">
              {projects.slice(1, 3).map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        )}

        {projects.length > 3 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
            {projects.slice(3, 6).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        )}

        <div className="md:hidden mt-8 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium"
            style={{ color: 'var(--color-accent, #D97706)' }}
          >
            View all projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, large = false }) {
  const videoRef = useRef(null)
  const [hovering, setHovering] = useState(false)
  const hasPreviewVideo = !!project.previewVideo

  function handleMouseEnter() {
    setHovering(true)
    if (videoRef.current && hasPreviewVideo) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => {})
    }
  }

  function handleMouseLeave() {
    setHovering(false)
    if (videoRef.current && hasPreviewVideo) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block relative overflow-hidden h-full"
      style={{ borderRadius: 'var(--radius-base, 2px)' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={`${large ? 'aspect-[16/10]' : 'aspect-[16/9]'} relative overflow-hidden`}>
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full" style={{ background: 'linear-gradient(135deg, #374151, #111827)' }} />
        )}

        {hasPreviewVideo && (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hovering ? 'opacity-100' : 'opacity-0'}`}
          >
            <source src={project.previewVideo} type="video/mp4" />
          </video>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent transition-opacity duration-300 group-hover:from-black/85" />

        <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
          {project.category?.name && (
            <div className="text-xs font-medium text-white/50 mb-2 tracking-wide">
              {project.category.name}
            </div>
          )}
          <h3 className={`${large ? 'text-xl lg:text-2xl' : 'text-lg'} font-semibold text-white mb-1 transition-transform duration-300 group-hover:translate-y-[-2px]`} style={{ fontFamily: 'var(--font-heading)' }}>
            {project.title}
          </h3>
          {project.location && (
            <div className="flex items-center gap-1.5 text-white/50 text-xs">
              <MapPin className="w-3 h-3" />
              {project.location}
            </div>
          )}
          <div className="mt-3 flex items-center gap-1.5 text-sm font-medium text-white/0 group-hover:text-white/80 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            View project <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </Link>
  )
}
