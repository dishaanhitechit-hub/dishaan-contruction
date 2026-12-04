import prisma from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, MapPin, Calendar, Building2, User } from 'lucide-react'


export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = await prisma.project.findUnique({ where: { slug } })
  if (!project) return {}
  return {
    title: project.metaTitle || `${project.title} | Dishaan Infrastructure`,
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
      <section className="relative pt-32 pb-20 bg-[var(--color-primary,#2D2D2D)]">
        <div className="relative mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <Link href="/projects" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> All Projects
          </Link>
          {project.category && (
            <div className="text-sm mb-3" style={{ color: 'var(--color-accent)' }}>
              {project.category.name}
            </div>
          )}
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            {project.title}
          </h1>
          <div className="flex flex-wrap gap-6 text-sm text-white/60">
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
        </div>
      </section>

      <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          {project.coverImage && (
            <div className="aspect-[21/9] mb-12 overflow-hidden" style={{ borderRadius: 'var(--radius-base)' }}>
              <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <div
                className="prose prose-gray max-w-none"
                style={{ color: 'var(--color-body-text)' }}
                dangerouslySetInnerHTML={{ __html: project.description || '' }}
              />

              {gallery.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-xl font-semibold mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                    Project Gallery
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {gallery.map((img, i) => (
                      <div key={i} className="aspect-[4/3] overflow-hidden" style={{ borderRadius: 'var(--radius-base)' }}>
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-8">
              {/* Project Details */}
              <div className="p-6 border" style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }}>
                <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                  Project Details
                </h3>
                <dl className="space-y-3">
                  {project.location && (
                    <div>
                      <dt className="text-xs uppercase tracking-wider" style={{ color: 'var(--color-muted-text)' }}>Location</dt>
                      <dd className="text-sm font-medium mt-1" style={{ color: 'var(--color-heading-text)' }}>{project.location}</dd>
                    </div>
                  )}
                  {project.category && (
                    <div>
                      <dt className="text-xs uppercase tracking-wider" style={{ color: 'var(--color-muted-text)' }}>Category</dt>
                      <dd className="text-sm font-medium mt-1" style={{ color: 'var(--color-heading-text)' }}>{project.category.name}</dd>
                    </div>
                  )}
                  {project.projectStatus && (
                    <div>
                      <dt className="text-xs uppercase tracking-wider" style={{ color: 'var(--color-muted-text)' }}>Status</dt>
                      <dd className="text-sm font-medium mt-1 capitalize" style={{ color: 'var(--color-heading-text)' }}>{project.projectStatus.replace('_', ' ')}</dd>
                    </div>
                  )}
                  {project.completionDate && (
                    <div>
                      <dt className="text-xs uppercase tracking-wider" style={{ color: 'var(--color-muted-text)' }}>Completion</dt>
                      <dd className="text-sm font-medium mt-1" style={{ color: 'var(--color-heading-text)' }}>{project.completionDate}</dd>
                    </div>
                  )}
                  {Object.entries(specs).map(([key, value]) => (
                    <div key={key}>
                      <dt className="text-xs uppercase tracking-wider" style={{ color: 'var(--color-muted-text)' }}>{key}</dt>
                      <dd className="text-sm font-medium mt-1" style={{ color: 'var(--color-heading-text)' }}>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="p-6 border" style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)', background: 'var(--color-surface)' }}>
                <h3 className="text-lg font-semibold mb-3" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                  Have a similar project?
                </h3>
                <p className="text-sm mb-4" style={{ color: 'var(--color-muted-text)' }}>
                  Let us help you bring your vision to life.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium w-full"
                  style={{
                    background: 'var(--color-button-bg, var(--color-accent))',
                    color: 'var(--color-button-text, #fff)',
                    borderRadius: 'var(--radius-button)'
                  }}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
