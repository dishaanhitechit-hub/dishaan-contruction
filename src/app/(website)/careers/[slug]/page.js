import prisma from '@/lib/db'
import { notFound } from 'next/navigation'
import { MapPin, Clock, Briefcase, DollarSign } from 'lucide-react'
import PageHero from '@/components/website/PageHero'
import ApplicationForm from './ApplicationForm'
import AnimatedSection from '@/components/website/AnimatedSection'

export const dynamic = 'force-dynamic'

export default async function CareerDetailPage({ params }) {
  const { slug } = await params
  const position = await prisma.jobPosition.findUnique({ where: { slug } })
  if (!position || position.status !== 'published') notFound()

  return (
    <>
      <PageHero
        title={position.title}
        backLink="/careers"
        backLabel="All Positions"
      >
        <div className="flex flex-wrap gap-4 text-sm text-white/50">
          {position.department && <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4" />{position.department}</span>}
          {position.location && <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{position.location}</span>}
          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{position.type}</span>
          {position.salary && <span className="flex items-center gap-1.5"><DollarSign className="w-4 h-4" />{position.salary}</span>}
        </div>
      </PageHero>

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-8">
              {position.description && (
                <AnimatedSection variant="fadeUp">
                  <h2 className="text-xl font-medium mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text, #212529)' }}>Description</h2>
                  <div className="prose prose-gray max-w-none text-sm leading-relaxed" style={{ color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }} dangerouslySetInnerHTML={{ __html: position.description }} />
                </AnimatedSection>
              )}
              {position.requirements && (
                <AnimatedSection variant="slideFromLeft">
                  <h2 className="text-xl font-medium mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text, #212529)' }}>Requirements</h2>
                  <div className="prose prose-gray max-w-none text-sm leading-relaxed" style={{ color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }} dangerouslySetInnerHTML={{ __html: position.requirements }} />
                </AnimatedSection>
              )}
              {position.benefits && (
                <AnimatedSection variant="slideFromRight">
                  <h2 className="text-xl font-medium mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text, #212529)' }}>Benefits</h2>
                  <div className="prose prose-gray max-w-none text-sm leading-relaxed" style={{ color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }} dangerouslySetInnerHTML={{ __html: position.benefits }} />
                </AnimatedSection>
              )}
            </div>

            <div>
              <AnimatedSection variant="scaleFromCenter" className="p-6 border sticky top-28" style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-base, 4px)' }}>
                <h3 className="text-lg font-medium mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text, #212529)' }}>Apply for this position</h3>
                <ApplicationForm positionId={position.id} />
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
