import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { projectSchema } from '@/lib/validation'

export async function GET(request, { params }) {
  const { id } = await params
  const project = await prisma.project.findUnique({ where: { id }, include: { category: true } })
  if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(project)
}

export async function PUT(request, { params }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  try {
    const body = await request.json()
    const parsed = projectSchema.partial().safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: 'Validation failed', details: parsed.error.flatten().fieldErrors }, { status: 400 })
    const project = await prisma.project.update({ where: { id }, data: parsed.data })
    await prisma.activityLog.create({ data: { userId: session.user.id, action: 'update', entity: 'project', entityId: id, details: `Updated project: ${project.title}` } })
    return NextResponse.json(project)
  } catch (error) {
    if (error.code === 'P2025') return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  try {
    const project = await prisma.project.delete({ where: { id } })
    await prisma.activityLog.create({ data: { userId: session.user.id, action: 'delete', entity: 'project', entityId: id, details: `Deleted project: ${project.title}` } })
    return NextResponse.json({ success: true })
  } catch (error) {
    if (error.code === 'P2025') return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 })
  }
}
