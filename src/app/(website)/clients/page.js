import prisma from '@/lib/db'

export const metadata = {
  title: 'Our Clients | Dishaan Infrastructure',
  description: 'Companies and organizations that trust us with their construction and infrastructure projects.',
}

export default async function ClientsPage() {
  const [clients, testimonials] = await Promise.all([
    prisma.client.findMany({ orderBy: { sortOrder: 'asc' } }),
    prisma.testimonial.findMany({ where: { status: 'published' }, orderBy: { sortOrder: 'asc' } })
  ])

  return (
    <>
      <section className="relative pt-32 pb-20 bg-[var(--color-primary,#2D2D2D)]">
        <div className="relative mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Our Clients
          </h1>
          <p className="text-lg text-white/60 max-w-2xl">
            Trusted by leading organizations across industries.
          </p>
        </div>
      </section>

      {/* Client Logos */}
      {clients.length > 0 && (
        <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
          <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {clients.map(client => (
                <div key={client.id} className="flex flex-col items-center p-6 border text-center" style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }}>
                  {client.logo ? (
                    <img src={client.logo} alt={client.name} className="h-16 w-auto object-contain mb-4" />
                  ) : (
                    <div className="h-16 w-16 mb-4 flex items-center justify-center text-2xl font-bold" style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-base)', color: 'var(--color-accent)' }}>
                      {client.name.charAt(0)}
                    </div>
                  )}
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--color-heading-text)' }}>{client.name}</h3>
                  {client.description && (
                    <p className="text-xs mt-1" style={{ color: 'var(--color-muted-text)' }}>{client.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-surface)' }}>
          <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
            <div className="max-w-2xl mb-14">
              <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
              <h2 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                Client Testimonials
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map(t => (
                <div key={t.id} className="p-6 border" style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)', background: 'var(--color-background)' }}>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--color-body-text)' }}>
                    &ldquo;{t.content}&rdquo;
                  </p>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: 'var(--color-heading-text)' }}>{t.author}</div>
                    {(t.role || t.company) && (
                      <div className="text-xs mt-0.5" style={{ color: 'var(--color-muted-text)' }}>
                        {[t.role, t.company].filter(Boolean).join(', ')}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {clients.length === 0 && testimonials.length === 0 && (
        <section className="py-20" style={{ background: 'var(--color-background)' }}>
          <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8 text-center">
            <p style={{ color: 'var(--color-muted-text)' }}>Client information is being updated. Please check back soon.</p>
          </div>
        </section>
      )}
    </>
  )
}
