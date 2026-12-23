import { getJobs } from '@/lib/careers'
import Link from 'next/link'
import { MapPin, Clock, Briefcase, ArrowRight } from 'lucide-react'
import PageHero from '@/components/website/PageHero'
import AnimatedSection, { AnimatedItem } from '@/components/website/AnimatedSection'

// vacancies change in HRMS at any time; getJobs() keeps the ERP from being asked on every visit
export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Careers | Dishaan Hi-tech (India) Pvt. Ltd.',
  description: 'Join our team and build your career with one of India\'s leading construction companies.',
}

export default async function CareersPage() {
  const jobs = await getJobs()
  const positions = jobs || []

  return (
    <>
      <PageHero
        title="Careers"
        description="Build your career with a team that is building the future. Explore current opportunities."
      />

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          {positions.length === 0 ? (
            <AnimatedSection variant="fadeUp" className="text-center py-20">
              <Briefcase className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--color-muted-text, #6B7280)' }} />
              <h2 className="text-xl font-medium mb-2" style={{ color: 'var(--color-heading-text, #212529)', fontFamily: 'var(--font-heading)' }}>
                {jobs ? 'No open positions at the moment' : 'Openings can\'t be shown right now'}
              </h2>
              <p className="text-sm" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                {jobs ? 'Check back later or send your resume to our HR department.' : 'Please check again in a few minutes.'}
              </p>
            </AnimatedSection>
          ) : (
            <AnimatedSection variant="staggerContainerSlow" className="space-y-4">
              {positions.map((pos, i) => (
                <AnimatedItem key={pos.id} variant={i % 2 === 0 ? 'slideFromLeft' : 'slideFromRight'} custom={i}>
                  <Link
                    href={`/careers/${pos.slug}`}
                    className="group flex flex-col md:flex-row md:items-center justify-between p-6 border transition-all duration-300 hover:shadow-md"
                    style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-base, 4px)' }}
                  >
                    <div className="flex-1">
                      <h2 className="text-lg font-medium mb-2 group-hover:text-[var(--color-accent)] transition-colors" style={{
                        fontFamily: 'var(--font-heading)',
                        color: 'var(--color-heading-text, #212529)'
                      }}>
                        {pos.title}
                      </h2>
                      <div className="flex flex-wrap gap-4 text-sm" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                        {pos.department && <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" />{pos.department}</span>}
                        {pos.location && <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{pos.location}</span>}
                        {pos.type && <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{pos.type}</span>}
                        {pos.experience && <span>{pos.experience}</span>}
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0">
                      <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all" style={{ color: 'var(--color-accent, #ED8B00)' }}>
                        View Details <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </AnimatedItem>
              ))}
            </AnimatedSection>
          )}
          <p className="text-sm text-center mt-12" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
            Already applied?{' '}
            <Link href="/careers/track" className="underline" style={{ color: 'var(--color-accent, #ED8B00)' }}>Track your application</Link>
          </p>
        </div>
      </section>
    </>
  )
}
