import prisma from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'


export async function generateMetadata({ params }) {
  const { slug } = await params
  const service = await prisma.service.findUnique({ where: { slug } })
  if (!service) return {}
  return {
    title: service.metaTitle || `${service.title} | Dishaan Infrastructure`,
    description: service.metaDesc || service.excerpt,
  }
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params
  const service = await prisma.service.findUnique({ where: { slug } })

  if (!service || service.status !== 'published') notFound()

  const relatedProjects = await prisma.project.findMany({
    where: { status: 'published' },
    take: 3,
    orderBy: { sortOrder: 'asc' }
  })

  let gallery = []
  try { gallery = JSON.parse(service.gallery || '[]') } catch {}

  let highlights = []
  try { highlights = JSON.parse(service.highlights || '[]') } catch {}

  return (
    <>
      <section className="relative pt-32 pb-20 bg-[var(--color-primary,#2D2D2D)]">
        <div className="relative mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <Link href="/services" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> All Services
          </Link>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            {service.title}
          </h1>
          {service.excerpt && (
            <p className="text-lg text-white/60 max-w-2xl">{service.excerpt}</p>
          )}
        </div>
      </section>

      <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              {service.coverImage && (
                <div className="aspect-[16/9] mb-10 overflow-hidden" style={{ borderRadius: 'var(--radius-base)' }}>
                  <img src={service.coverImage} alt={service.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div
                className="prose prose-gray max-w-none"
                style={{ color: 'var(--color-body-text)' }}
                dangerouslySetInnerHTML={{ __html: service.description || '' }}
              />

              {gallery.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-xl font-semibold mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                    Gallery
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

            <div>
              {highlights.length > 0 && (
                <div className="p-6 mb-8 border" style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }}>
                  <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                    Highlights
                  </h3>
                  <ul className="space-y-3">
                    {highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm" style={{ color: 'var(--color-body-text)' }}>
                        <div className="w-1.5 h-1.5 mt-2 shrink-0 bg-[var(--color-accent)]" style={{ borderRadius: '50%' }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="p-6 border" style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)', background: 'var(--color-surface)' }}>
                <h3 className="text-lg font-semibold mb-3" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                  Interested in this service?
                </h3>
                <p className="text-sm mb-4" style={{ color: 'var(--color-muted-text)' }}>
                  Contact our team to discuss your project requirements.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium w-full justify-center"
                  style={{
                    background: 'var(--color-button-bg, var(--color-accent))',
                    color: 'var(--color-button-text, #fff)',
                    borderRadius: 'var(--radius-button, 4px)'
                  }}
                >
                  Get a Quote <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <div className="mt-20 pt-16 border-t" style={{ borderColor: 'var(--color-border)' }}>
              <h3 className="text-2xl font-bold mb-8" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                Related Projects
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProjects.map(project => (
                  <Link key={project.id} href={`/projects/${project.slug}`} className="group block">
                    <div className="aspect-[16/10] mb-4 overflow-hidden" style={{ borderRadius: 'var(--radius-base)' }}>
                      {project.coverImage ? (
                        <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900" />
                      )}
                    </div>
                    <h4 className="font-semibold group-hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-heading-text)' }}>
                      {project.title}
                    </h4>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
