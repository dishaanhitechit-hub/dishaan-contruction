import prisma from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageHero from '@/components/website/PageHero'
import AnimatedSection, { AnimatedItem } from '@/components/website/AnimatedSection'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const service = await prisma.service.findUnique({ where: { slug } })
  if (!service) return {}
  return {
    title: service.metaTitle || `${service.title} | Dishaan Hi-tech (India) Pvt. Ltd.`,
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
      <PageHero
        title={service.title}
        description={service.excerpt}
        backLink="/services"
        backLabel="All Services"
      />

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              {service.coverImage && (
                <AnimatedSection variant="imageReveal" className="aspect-[16/9] mb-10 overflow-hidden" style={{ borderRadius: 'var(--radius-base, 4px)' }}>
                  <img src={service.coverImage} alt={service.title} className="w-full h-full object-cover" />
                </AnimatedSection>
              )}
              <AnimatedSection variant="fadeUp">
                <div
                  className="prose prose-gray max-w-none"
                  style={{ color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }}
                  dangerouslySetInnerHTML={{ __html: service.description || '' }}
                />
              </AnimatedSection>

              {gallery.length > 0 && (
                <AnimatedSection variant="fadeUp" className="mt-12">
                  <h3 className="text-xl font-medium mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text, #212529)' }}>
                    Gallery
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

            <div>
              {highlights.length > 0 && (
                <AnimatedSection variant="slideFromRight" className="p-6 mb-8 border" style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-base, 4px)' }}>
                  <h3 className="text-lg font-medium mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                    Highlights
                  </h3>
                  <ul className="space-y-3">
                    {highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm" style={{ color: 'var(--color-body-text)' }}>
                        <div className="w-1.5 h-1.5 mt-2 shrink-0 rounded-full" style={{ backgroundColor: 'var(--color-accent, #ED8B00)' }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </AnimatedSection>
              )}

              <AnimatedSection variant="slideFromRight" className="p-6 border" style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-base, 4px)', background: 'var(--color-surface, #F5F5F5)' }}>
                <h3 className="text-lg font-medium mb-3" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                  Interested in this service?
                </h3>
                <p className="text-sm mb-4" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                  Contact our team to discuss your project requirements.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium w-full justify-center text-white transition-all hover:brightness-110"
                  style={{
                    backgroundColor: 'var(--color-accent, #ED8B00)',
                    borderRadius: 'var(--radius-button, 4px)'
                  }}
                >
                  Get a Quote <ArrowRight className="w-4 h-4" />
                </Link>
              </AnimatedSection>
            </div>
          </div>

          {relatedProjects.length > 0 && (
            <div className="mt-20 pt-16 border-t" style={{ borderColor: 'var(--color-border, #E5E7EB)' }}>
              <AnimatedSection variant="clipReveal">
                <h3 className="text-2xl font-medium mb-8" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text, #212529)' }}>
                  Related Projects
                </h3>
              </AnimatedSection>
              <AnimatedSection variant="staggerContainerFast" className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProjects.map((project, i) => (
                  <AnimatedItem key={project.id} variant="scaleFromCenter" custom={i}>
                    <Link href={`/projects/${project.slug}`} className="group block">
                      <div className="aspect-[4/3] mb-4 overflow-hidden" style={{ borderRadius: 'var(--radius-base, 4px)' }}>
                        {project.coverImage ? (
                          <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                        ) : (
                          <div className="w-full h-full" style={{ background: 'linear-gradient(135deg, var(--color-primary, #022C42), #011520)' }} />
                        )}
                      </div>
                      <h4 className="font-medium group-hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-heading-text)', fontFamily: 'var(--font-heading)' }}>
                        {project.title}
                      </h4>
                    </Link>
                  </AnimatedItem>
                ))}
              </AnimatedSection>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
