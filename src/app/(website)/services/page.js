import prisma from '@/lib/db'
import Link from 'next/link'
import { ArrowRight, Building2, Home, Route, Factory, ClipboardCheck, Hammer, Wrench, HardHat, Landmark } from 'lucide-react'
import PageHero from '@/components/website/PageHero'
import AnimatedSection, { AnimatedItem } from '@/components/website/AnimatedSection'


export const metadata = {
  title: 'Our Services | Dishaan Hi-tech (India) Pvt. Ltd.',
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
      <PageHero
        title="Our Services"
        description="Comprehensive construction and infrastructure solutions tailored to meet the demands of modern development."
      />

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <AnimatedSection variant="staggerContainer" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] || Building2
              return (
                <AnimatedItem key={service.id} variant="scaleUp" custom={i}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex gap-6 p-6 lg:p-8 border transition-all duration-300 hover:shadow-md h-full"
                    style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-base, 4px)', background: 'var(--color-background)' }}
                  >
                    <div className="shrink-0">
                      <div className="w-14 h-14 flex items-center justify-center" style={{ background: 'var(--color-surface, #F5F5F5)', borderRadius: 'var(--radius-base, 4px)' }}>
                        <Icon className="w-7 h-7" style={{ color: 'var(--color-accent, #ED8B00)' }} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-medium mb-2 group-hover:text-[var(--color-accent)] transition-colors" style={{
                        fontFamily: 'var(--font-heading)',
                        color: 'var(--color-heading-text, #212529)'
                      }}>
                        {service.title}
                      </h2>
                      <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                        {service.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all" style={{ color: 'var(--color-accent, #ED8B00)' }}>
                        Learn more <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </AnimatedItem>
              )
            })}
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
