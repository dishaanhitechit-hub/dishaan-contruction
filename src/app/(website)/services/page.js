import prisma from '@/lib/db'
import Link from 'next/link'
import { ArrowRight, Building2, Home, Route, Factory, ClipboardCheck, Hammer, Wrench, HardHat, Landmark } from 'lucide-react'


export const metadata = {
  title: 'Our Services | Dishaan Infrastructure',
  description: 'Comprehensive construction and infrastructure services including commercial, residential, industrial, and infrastructure development.',
}

const iconMap = { Building2, Home, Route, Factory, ClipboardCheck, Hammer, Wrench, HardHat, Landmark }

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    where: { status: 'published' },
    orderBy: { sortOrder: 'asc' }
  })

  return (
    <>
      <section className="relative pt-32 pb-20 bg-[var(--color-primary,#2D2D2D)]">
        <div className="relative mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Our Services
          </h1>
          <p className="text-lg text-white/60 max-w-2xl">
            Comprehensive construction and infrastructure solutions tailored to meet the demands of modern development.
          </p>
        </div>
      </section>

      <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] || Building2
              return (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="group flex gap-6 p-6 lg:p-8 border transition-all hover:shadow-md"
                  style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)', background: 'var(--color-background)' }}
                >
                  <div className="shrink-0">
                    <div className="w-14 h-14 flex items-center justify-center" style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-base)' }}>
                      <Icon className="w-7 h-7" style={{ color: 'var(--color-accent)' }} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold mb-2 group-hover:text-[var(--color-accent)] transition-colors" style={{
                      fontFamily: 'var(--font-heading)',
                      color: 'var(--color-heading-text)'
                    }}>
                      {service.title}
                    </h2>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-muted-text)' }}>
                      {service.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all" style={{ color: 'var(--color-accent)' }}>
                      Learn more <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
