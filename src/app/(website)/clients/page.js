import prisma from '@/lib/db'
import PageHero from '@/components/website/PageHero'
import AnimatedSection, { AnimatedItem } from '@/components/website/AnimatedSection'

export const metadata = {
  title: 'Our Clients | Dishaan Hi-tech (India) Pvt. Ltd.',
  description: 'Companies and organizations that trust us with their construction and infrastructure projects.',
}

export default async function ClientsPage() {
  const [clients, testimonials] = await Promise.all([
    prisma.client.findMany({ orderBy: { sortOrder: 'asc' } }),
    prisma.testimonial.findMany({ where: { status: 'published' }, orderBy: { sortOrder: 'asc' } })
  ])

  return (
    <>
      <PageHero
        title="Our Clients"
        description="Trusted by leading organizations across industries."
      />

      {clients.length > 0 && (
        <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
          <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
            <AnimatedSection variant="staggerContainerFast" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {clients.map((client, i) => (
                <AnimatedItem key={client.id} variant="scaleUp" custom={i}>
                  <div className="flex flex-col items-center p-6 border text-center" style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-base, 4px)' }}>
                    {client.logo ? (
                      <img src={client.logo} alt={client.name} className="h-16 w-auto object-contain mb-4" />
                    ) : (
                      <div className="h-16 w-16 mb-4 flex items-center justify-center text-2xl font-medium" style={{ background: 'var(--color-surface, #F5F5F5)', borderRadius: 'var(--radius-base, 4px)', color: 'var(--color-accent, #ED8B00)' }}>
                        {client.name.charAt(0)}
                      </div>
                    )}
                    <h3 className="text-sm font-medium" style={{ color: 'var(--color-heading-text, #212529)' }}>{client.name}</h3>
                    {client.description && (
                      <p className="text-xs mt-1" style={{ color: 'var(--color-muted-text, #6B7280)' }}>{client.description}</p>
                    )}
                  </div>
                </AnimatedItem>
              ))}
            </AnimatedSection>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-surface, #F5F5F5)' }}>
          <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
            <AnimatedSection variant="blurIn" className="max-w-2xl mb-14">
              <h2 className="text-3xl lg:text-[2.5rem] leading-tight" style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 'var(--font-weight-heading, 500)',
                color: 'var(--color-heading-text, #212529)'
              }}>
                Client Testimonials
              </h2>
            </AnimatedSection>
            <AnimatedSection variant="staggerContainer" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <AnimatedItem key={t.id} variant="fadeUp" custom={i}>
                  <div className="p-6 border h-full" style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-base, 4px)', background: 'var(--color-background)' }}>
                    <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }}>
                      &ldquo;{t.content}&rdquo;
                    </p>
                    <div>
                      <div className="text-sm font-medium" style={{ color: 'var(--color-heading-text)', fontFamily: 'var(--font-heading)' }}>{t.author}</div>
                      {(t.role || t.company) && (
                        <div className="text-xs mt-0.5" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                          {[t.role, t.company].filter(Boolean).join(', ')}
                        </div>
                      )}
                    </div>
                  </div>
                </AnimatedItem>
              ))}
            </AnimatedSection>
          </div>
        </section>
      )}

      {clients.length === 0 && testimonials.length === 0 && (
        <section className="py-20" style={{ background: 'var(--color-background)' }}>
          <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8 text-center">
            <p style={{ color: 'var(--color-muted-text, #6B7280)' }}>Client information is being updated. Please check back soon.</p>
          </div>
        </section>
      )}
    </>
  )
}
