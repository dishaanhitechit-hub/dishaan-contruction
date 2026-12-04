'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Search } from 'lucide-react'

export default function ProjectsPageClient({ projects = [], categories = [] }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    let result = projects
    if (activeCategory !== 'all') {
      result = result.filter(p => p.category?.slug === activeCategory)
    }
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.location?.toLowerCase().includes(q) ||
        p.excerpt?.toLowerCase().includes(q)
      )
    }
    return result
  }, [projects, activeCategory, search])

  return (
    <>
      <section className="relative pt-32 pb-20 bg-[var(--color-primary,#2D2D2D)]">
        <div className="relative mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Our Projects
          </h1>
          <p className="text-lg text-white/60 max-w-2xl">
            Explore our portfolio of construction and infrastructure projects delivered across India.
          </p>
        </div>
      </section>

      <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-12">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === 'all' ? 'text-white' : 'hover:opacity-80'
                }`}
                style={{
                  borderRadius: 'var(--radius-button)',
                  background: activeCategory === 'all' ? 'var(--color-primary)' : 'var(--color-surface)',
                  color: activeCategory === 'all' ? 'white' : 'var(--color-body-text)'
                }}
              >
                All
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    activeCategory === cat.slug ? 'text-white' : 'hover:opacity-80'
                  }`}
                  style={{
                    borderRadius: 'var(--radius-button)',
                    background: activeCategory === cat.slug ? 'var(--color-primary)' : 'var(--color-surface)',
                    color: activeCategory === cat.slug ? 'white' : 'var(--color-body-text)'
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--color-muted-text)' }} />
              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm border outline-none focus:ring-2 focus:ring-[var(--color-accent)]/20"
                style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)', background: 'var(--color-background)' }}
              />
            </div>
          </div>

          {/* Projects Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p style={{ color: 'var(--color-muted-text)' }}>No projects found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <Link href={`/projects/${project.slug}`} className="group block">
                    <div className="aspect-[16/10] overflow-hidden relative" style={{ borderRadius: 'var(--radius-base)' }}>
                      {project.coverImage ? (
                        <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      {project.category && (
                        <span className="absolute top-4 left-4 px-3 py-1 text-xs font-medium text-white bg-black/40 backdrop-blur-sm" style={{ borderRadius: 'var(--radius-base)' }}>
                          {project.category.name}
                        </span>
                      )}
                    </div>
                    <div className="mt-4">
                      <h3 className="text-lg font-semibold mb-1 group-hover:text-[var(--color-accent)] transition-colors" style={{
                        fontFamily: 'var(--font-heading)',
                        color: 'var(--color-heading-text)'
                      }}>
                        {project.title}
                      </h3>
                      {project.location && (
                        <div className="flex items-center gap-1.5 text-sm mb-2" style={{ color: 'var(--color-muted-text)' }}>
                          <MapPin className="w-3.5 h-3.5" />
                          {project.location}
                        </div>
                      )}
                      {project.excerpt && (
                        <p className="text-sm line-clamp-2" style={{ color: 'var(--color-muted-text)' }}>
                          {project.excerpt}
                        </p>
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
