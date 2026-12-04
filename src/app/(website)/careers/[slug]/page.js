import prisma from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, MapPin, Clock, Briefcase, DollarSign } from 'lucide-react'
import ApplicationForm from './ApplicationForm'


export default async function CareerDetailPage({ params }) {
  const { slug } = await params
  const position = await prisma.jobPosition.findUnique({ where: { slug } })
  if (!position || position.status !== 'published') notFound()

  return (
    <>
      <section className="relative pt-32 pb-20 bg-[var(--color-primary,#2D2D2D)]">
        <div className="relative mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <Link href="/careers" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> All Positions
          </Link>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            {position.title}
          </h1>
          <div className="flex flex-wrap gap-4 text-sm text-white/60">
            {position.department && <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4" />{position.department}</span>}
            {position.location && <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{position.location}</span>}
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{position.type}</span>
            {position.salary && <span className="flex items-center gap-1.5"><DollarSign className="w-4 h-4" />{position.salary}</span>}
          </div>
        </div>
      </section>

      <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-8">
              {position.description && (
                <div>
                  <h2 className="text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>Description</h2>
                  <div className="prose prose-gray max-w-none text-sm leading-relaxed" style={{ color: 'var(--color-body-text)' }} dangerouslySetInnerHTML={{ __html: position.description }} />
                </div>
              )}
              {position.requirements && (
                <div>
                  <h2 className="text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>Requirements</h2>
                  <div className="prose prose-gray max-w-none text-sm leading-relaxed" style={{ color: 'var(--color-body-text)' }} dangerouslySetInnerHTML={{ __html: position.requirements }} />
                </div>
              )}
              {position.benefits && (
                <div>
                  <h2 className="text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>Benefits</h2>
                  <div className="prose prose-gray max-w-none text-sm leading-relaxed" style={{ color: 'var(--color-body-text)' }} dangerouslySetInnerHTML={{ __html: position.benefits }} />
                </div>
              )}
            </div>

            <div>
              <div className="p-6 border sticky top-28" style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }}>
                <h3 className="text-lg font-bold mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>Apply for this position</h3>
                <ApplicationForm positionId={position.id} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
