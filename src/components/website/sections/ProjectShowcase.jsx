'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { MapPin } from 'lucide-react'
import { motion, viewport, fadeUp, fadeDown, scaleFromCenter, staggerContainerSlow } from '@/lib/motion'

export default function ProjectShowcase({ config = {}, projects = [] }) {
  const [activeCategory, setActiveCategory] = useState('all')

  const { heading = 'Our Work in Action', description = '' } = config

  if (!projects.length) return null

  const categories = ['all', ...new Set(projects.map(p => p.category?.name).filter(Boolean))]
  const filtered = activeCategory === 'all' ? projects : projects.filter(p => p.category?.name === activeCategory)

  return (
    <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <motion.div
          className="text-center mb-10"
          variants={fadeDown}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <h2 className="text-3xl lg:text-[2.5rem] leading-tight mb-3" style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 'var(--font-weight-heading, 500)',
            color: 'var(--color-heading-text, #212529)'
          }}>
            {heading}
          </h2>
          {description && (
            <p className="text-base" style={{ color: 'var(--color-muted-text, #6B7280)' }}>{description}</p>
          )}
        </motion.div>

        {categories.length > 2 && (
          <motion.div
            className="flex justify-center gap-0 mb-12"
            variants={scaleFromCenter}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <div className="inline-flex flex-wrap border overflow-hidden" style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-button, 4px)' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    activeCategory === cat ? 'text-white' : 'hover:bg-gray-50'
                  }`}
                  style={{
                    fontFamily: 'var(--font-body)',
                    ...(activeCategory === cat ? { backgroundColor: 'var(--color-accent, #ED8B00)' } : { color: 'var(--color-body-text, #212529)' })
                  }}
                >
                  {cat === 'all' ? 'All' : cat}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {filtered.map((project, i) => (
            <motion.div key={project.id} variants={scaleFromCenter} custom={i}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          custom={4}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-3 text-sm font-medium border transition-colors duration-200 hover:bg-gray-50"
            style={{
              borderColor: 'var(--color-border, #E5E7EB)',
              borderRadius: 'var(--radius-button, 4px)',
              color: 'var(--color-body-text, #212529)',
              fontFamily: 'var(--font-body)'
            }}
          >
            View All Projects
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

function ProjectCard({ project }) {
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
    }
  }

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block relative overflow-hidden"
      style={{ borderRadius: 'var(--radius-base, 4px)' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full" style={{ background: 'linear-gradient(135deg, var(--color-primary, #022C42), #011520)' }} />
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

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {project.location && (
          <div className="absolute bottom-14 left-4">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-medium text-white rounded-sm"
              style={{ backgroundColor: 'var(--color-accent, #ED8B00)' }}>
              <MapPin className="w-2.5 h-2.5" />
              {project.location}
            </span>
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-base font-medium text-white" style={{ fontFamily: 'var(--font-heading)' }}>
            {project.title}
          </h3>
        </div>
      </div>
    </Link>
  )
}
