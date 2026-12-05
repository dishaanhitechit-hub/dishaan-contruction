import prisma from '@/lib/db'
import ProjectsPageClient from './ProjectsPageClient'


export const metadata = {
  title: 'Our Projects | Dishaan Hi-tech (India) Pvt. Ltd.',
  description: 'Explore our portfolio of completed and ongoing construction and infrastructure projects.',
}

export default async function ProjectsPage() {
  const [projects, categories] = await Promise.all([
    prisma.project.findMany({
      where: { status: 'published' },
      orderBy: { sortOrder: 'asc' },
      include: { category: true }
    }),
    prisma.projectCategory.findMany({
      orderBy: { sortOrder: 'asc' }
    })
  ])

  return <ProjectsPageClient projects={projects} categories={categories} />
}
