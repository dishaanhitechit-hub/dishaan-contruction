import { getSiteSettings } from '@/lib/theme'
import ContactForm from './ContactForm'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export const metadata = {
  title: 'Contact Us | Dishaan Infrastructure',
  description: 'Get in touch with our team to discuss your construction and infrastructure project requirements.',
}

export default async function ContactPage() {
  const settings = await getSiteSettings()

  return (
    <>
      <section className="relative pt-32 pb-20 bg-[var(--color-primary,#2D2D2D)]">
        <div className="relative mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Contact Us
          </h1>
          <p className="text-lg text-white/60 max-w-2xl">
            Reach out to discuss your project requirements. Our team is ready to help.
          </p>
        </div>
      </section>

      <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-8" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                Get In Touch
              </h2>
              <div className="space-y-6">
                {settings.company_address && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 flex items-center justify-center" style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-base)' }}>
                      <MapPin className="w-5 h-5" style={{ color: 'var(--color-accent)' }} />
                    </div>
                    <div>
                      <div className="text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text)' }}>Address</div>
                      <div className="text-sm" style={{ color: 'var(--color-muted-text)' }}>{settings.company_address}</div>
                    </div>
                  </div>
                )}
                {settings.company_phone && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 flex items-center justify-center" style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-base)' }}>
                      <Phone className="w-5 h-5" style={{ color: 'var(--color-accent)' }} />
                    </div>
                    <div>
                      <div className="text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text)' }}>Phone</div>
                      <a href={`tel:${settings.company_phone}`} className="text-sm hover:underline" style={{ color: 'var(--color-muted-text)' }}>
                        {settings.company_phone}
                      </a>
                    </div>
                  </div>
                )}
                {settings.company_email && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 flex items-center justify-center" style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-base)' }}>
                      <Mail className="w-5 h-5" style={{ color: 'var(--color-accent)' }} />
                    </div>
                    <div>
                      <div className="text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text)' }}>Email</div>
                      <a href={`mailto:${settings.company_email}`} className="text-sm hover:underline" style={{ color: 'var(--color-muted-text)' }}>
                        {settings.company_email}
                      </a>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 shrink-0 flex items-center justify-center" style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-base)' }}>
                    <Clock className="w-5 h-5" style={{ color: 'var(--color-accent)' }} />
                  </div>
                  <div>
                    <div className="text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text)' }}>Working Hours</div>
                    <div className="text-sm" style={{ color: 'var(--color-muted-text)' }}>
                      Monday – Friday: 9:00 AM – 6:00 PM<br />
                      Saturday: 9:00 AM – 1:00 PM
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="p-8 border" style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }}>
                <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                  Send us a message
                </h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
