import prisma from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MapPin, Calendar, User } from 'lucide-react'
import PageHero from '@/components/website/PageHero'
import AnimatedSection, { AnimatedItem } from '@/components/website/AnimatedSection'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = await prisma.project.findUnique({ where: { slug } })
  if (!project) return {}
  return {
    title: project.metaTitle || `${project.title} | Dishaan Hi-tech (India) Pvt. Ltd.`,
    description: project.metaDesc || project.excerpt,
  }
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params
  const project = await prisma.project.findUnique({
    where: { slug },
    include: { category: true, client: true }
  })

  if (!project || project.status !== 'published') notFound()

  let gallery = []
  try { gallery = JSON.parse(project.gallery || '[]') } catch {}

  let specs = {}
  try { specs = JSON.parse(project.specs || '{}') } catch {}

  return (
    <>
      <PageHero
        title={project.title}
        description={project.excerpt}
        backLink="/projects"
        backLabel="All Projects"
      >
        <div className="flex flex-wrap gap-6 text-sm text-white/50">
          {project.location && (
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> {project.location}
            </div>
          )}
          {project.completionDate && (
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" /> {project.completionDate}
            </div>
          )}
          {(project.clientName || project.client?.name) && (
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" /> {project.clientName || project.client?.name}
            </div>
          )}
        </div>
      </PageHero>

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          {project.coverImage && (
            <AnimatedSection variant="imageReveal" className="aspect-[21/9] mb-12 overflow-hidden" style={{ borderRadius: 'var(--radius-base, 4px)' }}>
              <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover" />
            </AnimatedSection>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <AnimatedSection variant="fadeUp">
                <div
                  className="prose prose-gray max-w-none"
                  style={{ color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }}
                  dangerouslySetInnerHTML={{ __html: project.description || '' }}
                />
              </AnimatedSection>

              {gallery.length > 0 && (
                <AnimatedSection variant="fadeUp" className="mt-12">
                  <h3 className="text-xl font-medium mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text, #212529)' }}>
                    Project Gallery
                  </h3>
                  <AnimatedSection variant="staggerContainerFast" className="grid grid-cols-2 gap-4">
                    {gallery.map((img, i) => (
                      <AnimatedItem key={i} variant="scaleUp" custom={i}>
                        <div className="aspect-[4/3] overflow-hidden" style={{ borderRadius: 'var(--radius-base, 4px)' }}>
                          <img src={img} alt="" className="w-full h-full object-cover" />
                        </div>
                      </AnimatedItem>
                    ))}
                  </AnimatedSection>
                </AnimatedSection>
              )}
            </div>

            <div className="space-y-8">
              <AnimatedSection variant="slideFromRight" className="p-6 border" style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-base, 4px)' }}>
                <h3 className="text-lg font-medium mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                  Project Details
                </h3>
                <dl className="space-y-3">
                  {project.location && (
                    <div>
                      <dt className="text-xs tracking-[0.1em] uppercase" style={{ color: 'var(--color-muted-text, #6B7280)' }}>Location</dt>
                      <dd className="text-sm font-medium mt-1" style={{ color: 'var(--color-heading-text)' }}>{project.location}</dd>
                    </div>
                  )}
                  {project.category && (
                    <div>
                      <dt className="text-xs tracking-[0.1em] uppercase" style={{ color: 'var(--color-muted-text)' }}>Category</dt>
                      <dd className="text-sm font-medium mt-1" style={{ color: 'var(--color-heading-text)' }}>{project.category.name}</dd>
                    </div>
                  )}
                  {project.projectStatus && (
                    <div>
                      <dt className="text-xs tracking-[0.1em] uppercase" style={{ color: 'var(--color-muted-text)' }}>Status</dt>
                      <dd className="text-sm font-medium mt-1 capitalize" style={{ color: 'var(--color-heading-text)' }}>{project.projectStatus.replace('_', ' ')}</dd>
                    </div>
                  )}
                  {project.completionDate && (
                    <div>
                      <dt className="text-xs tracking-[0.1em] uppercase" style={{ color: 'var(--color-muted-text)' }}>Completion</dt>
                      <dd className="text-sm font-medium mt-1" style={{ color: 'var(--color-heading-text)' }}>{project.completionDate}</dd>
                    </div>
                  )}
                  {Object.entries(specs).map(([key, value]) => (
                    <div key={key}>
                      <dt className="text-xs tracking-[0.1em] uppercase" style={{ color: 'var(--color-muted-text)' }}>{key}</dt>
                      <dd className="text-sm font-medium mt-1" style={{ color: 'var(--color-heading-text)' }}>{value}</dd>
                    </div>
                  ))}
                </dl>
              </AnimatedSection>

              <AnimatedSection variant="scaleFromCenter" className="p-6 border" style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-base, 4px)', background: 'var(--color-surface, #F5F5F5)' }}>
                <h3 className="text-lg font-medium mb-3" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                  Have a similar project?
                </h3>
                <p className="text-sm mb-4" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                  Let us help you bring your vision to life.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium w-full text-white transition-all hover:brightness-110"
                  style={{
                    backgroundColor: 'var(--color-accent, #ED8B00)',
                    borderRadius: 'var(--radius-button, 4px)'
                  }}
                >
                  Contact Us
                </Link>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
