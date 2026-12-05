import prisma from '@/lib/db'
import { getSiteSettings } from '@/lib/theme'
import AboutPageClient from './AboutPageClient'


export const metadata = {
  title: 'About Us | Dishaan Hi-tech (India) Pvt. Ltd.',
  description: 'Learn about our company, our mission, and our team of experienced professionals.',
}

export default async function AboutPage() {
  const settings = await getSiteSettings()
  const teamMembers = await prisma.teamMember.findMany({
    where: { status: 'published' },
    orderBy: { sortOrder: 'asc' }
  })

  return <AboutPageClient settings={settings} teamMembers={teamMembers} />
}
