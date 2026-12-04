'use client'

import { motion } from 'framer-motion'
import { Target, Eye, Shield, Award, Users, TrendingUp } from 'lucide-react'

const values = [
  { icon: Shield, title: 'Safety First', description: 'Zero-compromise approach to workplace safety across every project site.' },
  { icon: Award, title: 'Quality Excellence', description: 'ISO-certified processes ensuring the highest standards in every delivery.' },
  { icon: Target, title: 'On-Time Delivery', description: 'Proven track record of completing projects on schedule and within budget.' },
  { icon: Users, title: 'Client Partnership', description: 'Collaborative approach that puts client goals at the center of everything we do.' },
  { icon: TrendingUp, title: 'Innovation', description: 'Adopting advanced construction techniques and sustainable building practices.' },
  { icon: Eye, title: 'Transparency', description: 'Open communication and real-time project reporting for complete visibility.' }
]

const milestones = [
  { year: '2009', title: 'Company Founded', description: 'Established with a vision to transform construction quality in India.' },
  { year: '2012', title: 'First Major Project', description: 'Completed our first commercial complex, establishing our reputation for quality.' },
  { year: '2015', title: 'Infrastructure Division', description: 'Expanded into large-scale infrastructure development projects.' },
  { year: '2018', title: 'ISO Certification', description: 'Achieved ISO 9001 and ISO 14001 certifications for quality and environmental management.' },
  { year: '2021', title: 'Regional Expansion', description: 'Expanded operations across multiple states with 200+ completed projects.' },
  { year: '2024', title: 'Digital Transformation', description: 'Implemented advanced project management and BIM technologies.' }
]

export default function AboutPageClient({ settings = {}, teamMembers = [] }) {
  const companyName = settings.company_name || 'Dishaan Infrastructure'

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[var(--color-primary,#2D2D2D)]">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
        <div className="relative mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              About {companyName}
            </h1>
            <p className="text-lg text-white/60 max-w-2xl">
              Building the future with engineering excellence, sustainable practices, and an unwavering commitment to quality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                Engineering Excellence Since Inception
              </h2>
              <div className="space-y-4 text-base leading-relaxed" style={{ color: 'var(--color-body-text)' }}>
                <p>
                  {companyName} is a premier construction and infrastructure company delivering world-class solutions across residential, commercial, industrial, and infrastructure sectors.
                </p>
                <p>
                  With a team of experienced engineers, architects, and project managers, we bring decades of combined expertise to every project. Our commitment to safety, quality, and sustainability has earned us the trust of clients across the country.
                </p>
                <p>
                  From ground-up construction to complex infrastructure development, we handle every phase of the project lifecycle with precision and professionalism.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden" style={{ borderRadius: 'var(--radius-base)' }}>
              <div className="absolute inset-0 flex items-center justify-center text-white/20 text-sm">
                Company image placeholder
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-surface)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-8 lg:p-10" style={{ background: 'var(--color-background)', borderRadius: 'var(--radius-base)' }}>
              <Target className="w-8 h-8 mb-4" style={{ color: 'var(--color-accent)' }} />
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                Our Mission
              </h3>
              <p className="leading-relaxed" style={{ color: 'var(--color-body-text)' }}>
                To deliver construction and infrastructure projects of the highest quality, on time and within budget, while maintaining the highest standards of safety, sustainability, and professional integrity.
              </p>
            </div>
            <div className="p-8 lg:p-10" style={{ background: 'var(--color-background)', borderRadius: 'var(--radius-base)' }}>
              <Eye className="w-8 h-8 mb-4" style={{ color: 'var(--color-accent)' }} />
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                Our Vision
              </h3>
              <p className="leading-relaxed" style={{ color: 'var(--color-body-text)' }}>
                To be recognized as a leading construction and infrastructure company, known for engineering excellence, innovative solutions, and transformative impact on the communities we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: 'var(--color-border)' }}>
            {values.map((value, i) => {
              const Icon = value.icon
              return (
                <div key={i} className="p-8" style={{ background: 'var(--color-background)' }}>
                  <Icon className="w-6 h-6 mb-4" style={{ color: 'var(--color-accent)' }} />
                  <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted-text)' }}>
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-surface)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
              Our Journey
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px" style={{ background: 'var(--color-border)' }} />
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex items-start gap-8 mb-12 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : ''} hidden lg:block`} />
                <div className="relative z-10 w-8 h-8 shrink-0 flex items-center justify-center bg-[var(--color-accent,#D97706)] text-white text-xs font-bold" style={{ borderRadius: '50%' }}>
                  {i + 1}
                </div>
                <div className="flex-1 pb-2">
                  <div className="text-sm font-semibold mb-1" style={{ color: 'var(--color-accent)' }}>{m.year}</div>
                  <h3 className="text-lg font-semibold mb-1" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>{m.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--color-muted-text)' }}>{m.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      {teamMembers.length > 0 && (
        <section id="team" className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
          <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
            <div className="max-w-2xl mb-14">
              <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
              <h2 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                Our Leadership
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map(member => (
                <div key={member.id}>
                  <div className="aspect-[3/4] mb-4 overflow-hidden" style={{ borderRadius: 'var(--radius-base)', background: 'var(--color-surface)' }}>
                    {member.photo ? (
                      <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
                        <Users className="w-12 h-12 text-gray-400" />
                      </div>
                    )}
                  </div>
                  <h3 className="font-semibold" style={{ color: 'var(--color-heading-text)', fontFamily: 'var(--font-heading)' }}>
                    {member.name}
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--color-accent)' }}>{member.role}</p>
                  {member.bio && (
                    <p className="text-sm mt-2 line-clamp-3" style={{ color: 'var(--color-muted-text)' }}>{member.bio}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
