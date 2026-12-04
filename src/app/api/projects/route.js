import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { projectSchema } from '@/lib/validation'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')
  const category = searchParams.get('category')
  const where = {}
  if (status) where.status = status
  if (category) where.categoryId = category

  const projects = await prisma.project.findMany({
    where,
    orderBy: { sortOrder: 'asc' },
    include: { category: true }
  })
  return NextResponse.json(projects)
}

export async function POST(request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const parsed = projectSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed', details: parsed.error.flatten().fieldErrors }, { status: 400 })
    }

    const project = await prisma.project.create({ data: parsed.data })
    await prisma.activityLog.create({
      data: { userId: session.user.id, action: 'create', entity: 'project', entityId: project.id, details: `Created project: ${project.title}` }
    })
    return NextResponse.json(project, { status: 201 })
  } catch (error) {
    if (error.code === 'P2002') return NextResponse.json({ error: 'A project with this slug already exists' }, { status: 409 })
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
  }
}
