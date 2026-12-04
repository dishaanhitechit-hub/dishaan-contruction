import prisma from '@/lib/db'
import Link from 'next/link'
import { MapPin, Clock, Briefcase, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Careers | Dishaan Infrastructure',
  description: 'Join our team and build your career with one of India\'s leading construction companies.',
}

export default async function CareersPage() {
  const positions = await prisma.jobPosition.findMany({
    where: { status: 'published' },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <>
      <section className="relative pt-32 pb-20 bg-[var(--color-primary,#2D2D2D)]">
        <div className="relative mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Careers
          </h1>
          <p className="text-lg text-white/60 max-w-2xl">
            Build your career with a team that is building the future. Explore current opportunities.
          </p>
        </div>
      </section>

      <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          {positions.length === 0 ? (
            <div className="text-center py-20">
              <Briefcase className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--color-muted-text)' }} />
              <h2 className="text-xl font-semibold mb-2" style={{ color: 'var(--color-heading-text)' }}>
                No open positions at the moment
              </h2>
              <p className="text-sm" style={{ color: 'var(--color-muted-text)' }}>
                Check back later or send your resume to our HR department.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {positions.map(pos => (
                <Link
                  key={pos.id}
                  href={`/careers/${pos.slug}`}
                  className="group flex flex-col md:flex-row md:items-center justify-between p-6 border transition-all hover:shadow-md"
                  style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }}
                >
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold mb-2 group-hover:text-[var(--color-accent)] transition-colors" style={{
                      fontFamily: 'var(--font-heading)',
                      color: 'var(--color-heading-text)'
                    }}>
                      {pos.title}
                    </h2>
                    <div className="flex flex-wrap gap-4 text-sm" style={{ color: 'var(--color-muted-text)' }}>
                      {pos.department && <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" />{pos.department}</span>}
                      {pos.location && <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{pos.location}</span>}
                      <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{pos.type}</span>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all" style={{ color: 'var(--color-accent)' }}>
                      View Details <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
