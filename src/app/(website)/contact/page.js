import { getSiteSettings } from '@/lib/theme'
import ContactForm from './ContactForm'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import PageHero from '@/components/website/PageHero'
import AnimatedSection, { AnimatedItem } from '@/components/website/AnimatedSection'

export const metadata = {
  title: 'Contact Us | Dishaan Hi-tech (India) Pvt. Ltd.',
  description: 'Get in touch with our team to discuss your construction and infrastructure project requirements.',
}

export default async function ContactPage() {
  const settings = await getSiteSettings()

  return (
    <>
      <PageHero
        title="Contact Us"
        description="Reach out to discuss your project requirements. Our team is ready to help."
      />

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            <AnimatedSection variant="slideFromLeft" className="lg:col-span-2">
              <h2 className="text-2xl mb-8" style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 'var(--font-weight-heading, 500)',
                color: 'var(--color-heading-text, #212529)'
              }}>
                Get In Touch
              </h2>
              <AnimatedSection variant="staggerContainerSlow" className="space-y-6">
                {settings.company_address && (
                  <AnimatedItem variant="fadeUp">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 shrink-0 flex items-center justify-center" style={{ background: 'var(--color-surface, #F5F5F5)', borderRadius: 'var(--radius-base, 4px)' }}>
                        <MapPin className="w-5 h-5" style={{ color: 'var(--color-accent, #ED8B00)' }} />
                      </div>
                      <div>
                        <div className="text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text, #212529)' }}>Address</div>
                        <div className="text-sm" style={{ color: 'var(--color-muted-text, #6B7280)' }}>{settings.company_address}</div>
                      </div>
                    </div>
                  </AnimatedItem>
                )}
                {settings.company_phone && (
                  <AnimatedItem variant="fadeUp">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 shrink-0 flex items-center justify-center" style={{ background: 'var(--color-surface, #F5F5F5)', borderRadius: 'var(--radius-base, 4px)' }}>
                        <Phone className="w-5 h-5" style={{ color: 'var(--color-accent, #ED8B00)' }} />
                      </div>
                      <div>
                        <div className="text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text, #212529)' }}>Phone</div>
                        <a href={`tel:${settings.company_phone}`} className="text-sm hover:underline" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                          {settings.company_phone}
                        </a>
                      </div>
                    </div>
                  </AnimatedItem>
                )}
                {settings.company_email && (
                  <AnimatedItem variant="fadeUp">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 shrink-0 flex items-center justify-center" style={{ background: 'var(--color-surface, #F5F5F5)', borderRadius: 'var(--radius-base, 4px)' }}>
                        <Mail className="w-5 h-5" style={{ color: 'var(--color-accent, #ED8B00)' }} />
                      </div>
                      <div>
                        <div className="text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text, #212529)' }}>Email</div>
                        <a href={`mailto:${settings.company_email}`} className="text-sm hover:underline" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                          {settings.company_email}
                        </a>
                      </div>
                    </div>
                  </AnimatedItem>
                )}
                <AnimatedItem variant="fadeUp">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 flex items-center justify-center" style={{ background: 'var(--color-surface, #F5F5F5)', borderRadius: 'var(--radius-base, 4px)' }}>
                      <Clock className="w-5 h-5" style={{ color: 'var(--color-accent, #ED8B00)' }} />
                    </div>
                    <div>
                      <div className="text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text, #212529)' }}>Working Hours</div>
                      <div className="text-sm" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                        Monday – Friday: 9:00 AM – 6:00 PM<br />
                        Saturday: 9:00 AM – 1:00 PM
                      </div>
                    </div>
                  </div>
                </AnimatedItem>
              </AnimatedSection>
            </AnimatedSection>

            <AnimatedSection variant="scaleFromCenter" className="lg:col-span-3">
              <div className="p-8 border" style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-base, 4px)' }}>
                <h2 className="text-xl font-medium mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text, #212529)' }}>
                  Send us a message
                </h2>
                <ContactForm />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  )
}
