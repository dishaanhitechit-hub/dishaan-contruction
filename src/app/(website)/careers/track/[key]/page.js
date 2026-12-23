import Link from 'next/link'
import { Check, Pause, X } from 'lucide-react'
import PageHero from '@/components/website/PageHero'
import { getApplication } from '@/lib/careers'

export const dynamic = 'force-dynamic'

// a private link: keep it out of search engines and out of the address other sites see
export const metadata = {
  title: 'Your application | Dishaan Hi-tech (India) Pvt. Ltd.',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

const day = value => new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' })

const BADGE = {
  active: { background: '#E7F5EC', color: '#1D6B3A' },
  paused: { background: '#FDF3DC', color: '#7A5200' },
  closed: { background: '#F1F2F4', color: '#4B5563' },
}
const GREEN = '#1D7F44'

export default async function ApplicationPage({ params }) {
  const { key } = await params
  let application
  try {
    application = await getApplication(key)
  } catch (error) {
    console.error('Careers: application status could not be loaded:', error.message)
    return <PageHero title="Your application can't be shown right now" description="Please open this link again in a few minutes." backLink="/careers" backLabel="All Positions" />
  }
  if (!application) {
    return (
      <PageHero title="Application not found" description="This link is not right. Check the link in our email, or look up your application by its ID." backLink="/careers" backLabel="All Positions">
        <Link href="/careers/track" className="text-sm underline text-white">Look up by application ID</Link>
      </PageHero>
    )
  }

  const { state, steps } = application
  return (
    <>
      <PageHero title={application.job_title} description={`Application ID: ${application.application_no}`} backLink="/careers" backLabel="All Positions" />
      <section className="py-16" style={{ background: 'var(--color-background)', color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }}>
        <div className="mx-auto max-w-2xl px-6">
          <div className="p-6 border mb-10" style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }}>
            <p className="text-sm mb-3" style={{ color: 'var(--color-muted-text)' }}>Hello {application.name}</p>
            <span className="inline-block px-3 py-1 text-sm font-medium rounded-full" style={BADGE[state]}>{application.title}</span>
            <p className="mt-3">{application.message}</p>
            <p className="text-xs mt-4" style={{ color: 'var(--color-muted-text)' }}>
              {application.applied_date && <>Applied on {day(application.applied_date)}</>}
              {application.updated_at && <> · Last update {day(application.updated_at)}</>}
            </p>
          </div>

          <h2 className="text-xl font-medium mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>Application stages</h2>
          <ol>
            {steps.map((step, i) => {
              const done = step.state === 'done'
              const current = step.state === 'current'
              const colour = done ? GREEN : !current ? '#D1D5DB' : state === 'closed' ? '#6B7280' : 'var(--color-accent, #ED8B00)'
              return (
                <li key={step.name} aria-current={current ? 'step' : undefined} className="relative flex gap-4 pb-8 last:pb-0">
                  {i < steps.length - 1 && <span aria-hidden="true" className="absolute left-4 top-8 bottom-0 w-0.5 -translate-x-1/2" style={{ background: done ? GREEN : '#E5E7EB' }} />}
                  <span className="w-8 h-8 shrink-0 rounded-full border-2 flex items-center justify-center text-sm font-medium" style={{ borderColor: colour, background: done || current ? colour : 'transparent', color: done || current ? '#fff' : '#6B7280' }}>
                    {done ? <Check className="w-4 h-4" /> : current && state === 'paused' ? <Pause className="w-4 h-4" /> : current && state === 'closed' ? <X className="w-4 h-4" /> : i + 1}
                  </span>
                  <div className="pt-1">
                    <p className={current ? 'font-semibold' : ''} style={{ color: done || current ? 'var(--color-heading-text)' : 'var(--color-muted-text)' }}>
                      {step.name}
                      {current && <span className="font-normal text-sm"> ({state === 'active' ? 'you are here' : application.title.toLowerCase()})</span>}
                    </p>
                    {step.date && <p className="text-xs mt-0.5" style={{ color: 'var(--color-muted-text)' }}>{day(step.date)}</p>}
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>
    </>
  )
}
