import prisma from '@/lib/db'
import SectionRenderer from '@/components/website/SectionRenderer'


export default async function HomePage() {
  const homepage = await prisma.page.findUnique({
    where: { slug: 'home' },
    include: {
      sections: {
        where: { isEnabled: true },
        orderBy: { sortOrder: 'asc' }
      }
    }
  })

  const [services, projects, testimonials, clients, allProjects] = await Promise.all([
    prisma.service.findMany({
      where: { status: 'published' },
      orderBy: { sortOrder: 'asc' }
    }),
    prisma.project.findMany({
      where: { status: 'published', featured: true },
      orderBy: { sortOrder: 'asc' },
      take: 6,
      include: { category: true }
    }),
    prisma.testimonial.findMany({
      where: { status: 'published', featured: true },
      orderBy: { sortOrder: 'asc' }
    }),
    prisma.client.findMany({
      where: { featured: true },
      orderBy: { sortOrder: 'asc' }
    }),
    prisma.project.findMany({
      where: { status: 'published', location: { not: '' } },
      select: { location: true }
    })
  ])

  const locationMap = {}
  for (const p of allProjects) {
    if (!p.location) continue
    const city = p.location.split(',')[0].trim()
    locationMap[city] = (locationMap[city] || 0) + 1
  }
  const locations = Object.entries(locationMap).map(([name, projects]) => ({ name, projects }))

  return (
    <SectionRenderer
      sections={homepage?.sections || []}
      data={{ services, projects, testimonials, clients, locations }}
    />
  )
}
