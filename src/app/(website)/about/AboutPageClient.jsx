'use client'

import { Target, Eye, Shield, Award, Users, TrendingUp } from 'lucide-react'
import PageHero from '@/components/website/PageHero'
import { motion, viewport, fadeUp, fadeDown, slideFromLeft, slideFromRight, imageReveal, scaleUp, clipReveal, staggerContainer, staggerContainerSlow } from '@/lib/motion'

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
  const companyName = settings.company_name || 'Dishaan Hi-tech (India) Pvt. Ltd.'

  return (
    <>
      <PageHero
        title={`About ${companyName}`}
        description="Building the future with engineering excellence, sustainable practices, and an unwavering commitment to quality."
      />

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={slideFromLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <h2 className="text-3xl lg:text-[2.5rem] leading-tight mb-6" style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 'var(--font-weight-heading, 500)',
                color: 'var(--color-heading-text, #212529)'
              }}>
                Engineering Excellence Since Inception
              </h2>
              <div className="space-y-4 text-base leading-[1.8]" style={{ color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }}>
                <p>
                  {companyName} is a premier construction and infrastructure company delivering world-class solutions across residential, commercial, industrial, and infrastructure sectors.
                </p>
                <p>
                  With a team of experienced engineers, architects, and project managers, we bring decades of combined expertise to every project. Our commitment to safety, quality, and sustainability has earned us the trust of clients across the country.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="relative aspect-[4/3] overflow-hidden"
              style={{ borderRadius: 'var(--radius-base, 4px)', background: 'linear-gradient(135deg, var(--color-primary, #022C42), #011520)' }}
              variants={imageReveal}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <div className="absolute inset-0 flex items-center justify-center text-white/20 text-sm">
                Company image placeholder
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-surface, #F5F5F5)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <motion.div className="p-8 lg:p-10" style={{ background: 'var(--color-background)', borderRadius: 'var(--radius-base, 4px)' }} variants={slideFromLeft}>
              <Target className="w-7 h-7 mb-4" style={{ color: 'var(--color-accent, #ED8B00)' }} />
              <h3 className="text-2xl mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 'var(--font-weight-heading, 500)', color: 'var(--color-heading-text)' }}>
                Our Mission
              </h3>
              <p className="leading-relaxed text-base" style={{ color: 'var(--color-body-text)', fontFamily: 'var(--font-body)' }}>
                To deliver construction and infrastructure projects of the highest quality, on time and within budget, while maintaining the highest standards of safety, sustainability, and professional integrity.
              </p>
            </motion.div>
            <motion.div className="p-8 lg:p-10" style={{ background: 'var(--color-background)', borderRadius: 'var(--radius-base, 4px)' }} variants={slideFromRight}>
              <Eye className="w-7 h-7 mb-4" style={{ color: 'var(--color-accent, #ED8B00)' }} />
              <h3 className="text-2xl mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 'var(--font-weight-heading, 500)', color: 'var(--color-heading-text)' }}>
                Our Vision
              </h3>
              <p className="leading-relaxed text-base" style={{ color: 'var(--color-body-text)', fontFamily: 'var(--font-body)' }}>
                To be recognized as a leading construction and infrastructure company, known for engineering excellence, innovative solutions, and transformative impact on the communities we serve.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <motion.div
            className="max-w-2xl mb-14"
            variants={clipReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <h2 className="text-3xl lg:text-[2.5rem] leading-tight" style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 'var(--font-weight-heading, 500)',
              color: 'var(--color-heading-text, #212529)'
            }}>
              Our Core Values
            </h2>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
            style={{ backgroundColor: 'var(--color-border, #E5E7EB)' }}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {values.map((value, i) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={i}
                  className="p-8"
                  style={{ background: 'var(--color-background)' }}
                  variants={scaleUp}
                  custom={i}
                >
                  <Icon className="w-6 h-6 mb-4" style={{ color: 'var(--color-accent, #ED8B00)' }} />
                  <h3 className="text-lg font-medium mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                    {value.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-surface, #F5F5F5)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <motion.div
            className="max-w-2xl mb-14"
            variants={fadeDown}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <h2 className="text-3xl lg:text-[2.5rem] leading-tight" style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 'var(--font-weight-heading, 500)',
              color: 'var(--color-heading-text, #212529)'
            }}>
              Our Journey
            </h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px" style={{ background: 'var(--color-border, #E5E7EB)' }} />
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                className={`relative flex items-start gap-8 mb-12 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                variants={i % 2 === 0 ? slideFromLeft : slideFromRight}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : ''} hidden lg:block`} />
                <div className="relative z-10 w-8 h-8 shrink-0 flex items-center justify-center text-white text-xs font-medium" style={{
                  backgroundColor: 'var(--color-accent, #ED8B00)',
                  borderRadius: '50%'
                }}>
                  {i + 1}
                </div>
                <div className="flex-1 pb-2">
                  <div className="text-sm font-medium mb-1" style={{ color: 'var(--color-accent, #ED8B00)' }}>{m.year}</div>
                  <h3 className="text-lg font-medium mb-1" style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-heading-text)' }}>{m.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--color-muted-text, #6B7280)' }}>{m.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {teamMembers.length > 0 && (
        <section id="team" className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
          <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
            <motion.div
              className="max-w-2xl mb-14"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <h2 className="text-3xl lg:text-[2.5rem] leading-tight" style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 'var(--font-weight-heading, 500)',
                color: 'var(--color-heading-text, #212529)'
              }}>
                Our Leadership
              </h2>
            </motion.div>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={staggerContainerSlow}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              {teamMembers.map((member, i) => (
                <motion.div key={member.id} variants={scaleUp} custom={i}>
                  <div className="aspect-[3/4] mb-4 overflow-hidden" style={{ borderRadius: 'var(--radius-base, 4px)', background: 'var(--color-surface)' }}>
                    {member.photo ? (
                      <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--color-primary, #022C42), #011520)' }}>
                        <Users className="w-12 h-12 text-white/20" />
                      </div>
                    )}
                  </div>
                  <h3 className="font-medium" style={{ color: 'var(--color-heading-text)', fontFamily: 'var(--font-heading)' }}>
                    {member.name}
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--color-accent, #ED8B00)' }}>{member.role}</p>
                  {member.bio && (
                    <p className="text-sm mt-2 line-clamp-3" style={{ color: 'var(--color-muted-text, #6B7280)' }}>{member.bio}</p>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}
    </>
  )
}
