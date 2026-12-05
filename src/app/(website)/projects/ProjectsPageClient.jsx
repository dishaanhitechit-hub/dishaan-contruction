'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { MapPin, Search } from 'lucide-react'
import PageHero from '@/components/website/PageHero'
import { motion, viewport, scaleFromCenter, fadeUp, staggerContainerSlow } from '@/lib/motion'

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
      <PageHero
        title="Our Projects"
        description="Explore our portfolio of construction and infrastructure projects delivered across India."
      />

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <motion.div
            className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-12"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <div className="inline-flex flex-wrap border overflow-hidden" style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-button, 4px)' }}>
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  activeCategory === 'all' ? 'text-white' : 'hover:bg-gray-50'
                }`}
                style={{
                  fontFamily: 'var(--font-body)',
                  ...(activeCategory === 'all' ? { backgroundColor: 'var(--color-accent, #ED8B00)' } : { color: 'var(--color-body-text, #212529)' })
                }}
              >
                All
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    activeCategory === cat.slug ? 'text-white' : 'hover:bg-gray-50'
                  }`}
                  style={{
                    fontFamily: 'var(--font-body)',
                    ...(activeCategory === cat.slug ? { backgroundColor: 'var(--color-accent, #ED8B00)' } : { color: 'var(--color-body-text, #212529)' })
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
                style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base, 4px)', background: 'var(--color-background)', fontFamily: 'var(--font-body)' }}
              />
            </div>
          </motion.div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p style={{ color: 'var(--color-muted-text)' }}>No projects found matching your criteria.</p>
            </div>
          ) : (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={staggerContainerSlow}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              {filtered.map((project, i) => (
                <motion.div key={project.id} variants={scaleFromCenter} custom={i}>
                  <Link href={`/projects/${project.slug}`} className="group block">
                    <div className="aspect-[4/3] overflow-hidden relative" style={{ borderRadius: 'var(--radius-base, 4px)' }}>
                      {project.coverImage ? (
                        <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                      ) : (
                        <div className="w-full h-full" style={{ background: 'linear-gradient(135deg, var(--color-primary, #022C42), #011520)' }} />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      {project.category && (
                        <span className="absolute top-4 left-4 px-3 py-1 text-xs font-medium text-white" style={{
                          backgroundColor: 'var(--color-accent, #ED8B00)',
                          borderRadius: 'var(--radius-base, 4px)'
                        }}>
                          {project.category.name}
                        </span>
                      )}
                      {project.location && (
                        <div className="absolute bottom-14 left-4">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-medium text-white/90">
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
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </>
  )
}
