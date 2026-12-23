import { findJob, getJobs } from '@/lib/careers'
import { notFound } from 'next/navigation'
import { MapPin, Clock, Briefcase, Wallet, CalendarDays } from 'lucide-react'
import PageHero from '@/components/website/PageHero'
import ApplicationForm from './ApplicationForm'
import AnimatedSection from '@/components/website/AnimatedSection'

// HRMS sends this text already cleaned: basic formatting and its own pictures only
const RICH_TEXT = 'text-sm leading-relaxed break-words [&_p]:mb-3 [&_li]:mb-1 [&_li>p]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-3 '
  + '[&_a]:underline [&_a]:text-[var(--color-accent)] [&_b]:font-semibold [&_strong]:font-semibold [&_h1]:text-lg [&_h1]:font-medium [&_h2]:text-base [&_h2]:font-medium '
  + '[&_h3]:text-base [&_h3]:font-medium [&_h3]:mb-2 [&_blockquote]:border-l-4 [&_blockquote]:pl-3 [&_img]:max-w-full [&_img]:h-auto [&_img]:my-4'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const position = findJob(await getJobs() || [], slug)
  return { title: `${position?.title || 'Careers'} | Dishaan Hi-tech (India) Pvt. Ltd.` }
}

export default async function CareerDetailPage({ params }) {
  const { slug } = await params
  const jobs = await getJobs()
  // a passing ERP problem must not tell visitors and search engines that the job is gone
  if (!jobs) return <PageHero title="This job can't be shown right now" description="Please check again in a few minutes." backLink="/careers" backLabel="All Positions" />

  const position = findJob(jobs, slug)
  if (!position) notFound()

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
          {position.type && <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{position.type}</span>}
          {position.experience && <span>{position.experience}</span>}
          {position.salary && <span className="flex items-center gap-1.5"><Wallet className="w-4 h-4" />{position.salary}</span>}
          {position.deadline && <span className="flex items-center gap-1.5"><CalendarDays className="w-4 h-4" />Apply by {new Date(position.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</span>}
        </div>
      </PageHero>

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-8">
              {position.description && (
                <AnimatedSection variant="fadeUp">
                  <h2 className="text-xl font-medium mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text, #212529)' }}>Description</h2>
                  <div className={RICH_TEXT} style={{ color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }} dangerouslySetInnerHTML={{ __html: position.description }} />
                </AnimatedSection>
              )}
              {position.requirements && (
                <AnimatedSection variant="slideFromLeft">
                  <h2 className="text-xl font-medium mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text, #212529)' }}>Requirements</h2>
                  <div className={RICH_TEXT} style={{ color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }} dangerouslySetInnerHTML={{ __html: position.requirements }} />
                </AnimatedSection>
              )}
              {position.assessment && (
                <AnimatedSection variant="fadeUp">
                  <h2 className="text-xl font-medium mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text, #212529)' }}>Assessment</h2>
                  <div className={RICH_TEXT} style={{ color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }} dangerouslySetInnerHTML={{ __html: position.assessment }} />
                  <p className="text-sm mt-3" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                    {position.assessment_required ? 'Give your answer in the application form.' : 'Optional: give your answer in the application form.'}
                  </p>
                </AnimatedSection>
              )}
            </div>

            <div>
              <AnimatedSection variant="scaleFromCenter" className="p-6 border sticky top-28" style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-base, 4px)' }}>
                <h3 className="text-lg font-medium mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text, #212529)' }}>Apply for this position</h3>
                <ApplicationForm jobId={position.id} assessment={position.assessment ? (position.assessment_required ? 'required' : 'optional') : null} />
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
