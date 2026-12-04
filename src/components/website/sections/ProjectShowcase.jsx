'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'

export default function ProjectShowcase({ config = {}, projects = [] }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const { heading = 'Featured Work', description = '' } = config

  return (
    <section ref={ref} className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <div className="flex items-end justify-between mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-heading-text, #111827)'
            }}>
              {heading}
            </h2>
            {description && (
              <p style={{ color: 'var(--color-muted-text, #9CA3AF)' }}>{description}</p>
            )}
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden md:block"
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all"
              style={{ color: 'var(--color-accent, #D97706)' }}
            >
              View all projects <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* Projects Grid — varied layout */}
        {projects.length >= 3 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Large featured */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-7"
            >
              <ProjectCard project={projects[0]} large />
            </motion.div>
            {/* Two stacked */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {projects.slice(1, 3).map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.3 + i * 0.15 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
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
  return (
    <Link href={`/projects/${project.slug}`} className="group block relative overflow-hidden h-full" style={{ borderRadius: 'var(--radius-base, 4px)' }}>
      <div className={`${large ? 'aspect-[16/10]' : 'aspect-[16/9]'} relative overflow-hidden`}>
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          {project.location && (
            <div className="flex items-center gap-1.5 text-white/60 text-xs mb-2">
              <MapPin className="w-3 h-3" />
              {project.location}
            </div>
          )}
          <h3 className={`${large ? 'text-2xl' : 'text-lg'} font-semibold text-white mb-1`} style={{ fontFamily: 'var(--font-heading)' }}>
            {project.title}
          </h3>
          {project.excerpt && (
            <p className="text-sm text-white/60 line-clamp-2">{project.excerpt}</p>
          )}
        </div>
      </div>
    </Link>
  )
}
