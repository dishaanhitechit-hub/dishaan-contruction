import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { serviceSchema } from '@/lib/validation'

export async function GET(request, { params }) {
  const { id } = await params
  const service = await prisma.service.findUnique({ where: { id } })
  if (!service) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(service)
}

export async function PUT(request, { params }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  try {
    const body = await request.json()
    const parsed = serviceSchema.partial().safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed', details: parsed.error.flatten().fieldErrors }, { status: 400 })
    }

    const service = await prisma.service.update({
      where: { id },
      data: parsed.data
    })

    await prisma.activityLog.create({
      data: { userId: session.user.id, action: 'update', entity: 'service', entityId: id, details: `Updated service: ${service.title}` }
    })

    return NextResponse.json(service)
  } catch (error) {
    if (error.code === 'P2025') return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({ error: 'Failed to update service' }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  try {
    const service = await prisma.service.delete({ where: { id } })
    await prisma.activityLog.create({
      data: { userId: session.user.id, action: 'delete', entity: 'service', entityId: id, details: `Deleted service: ${service.title}` }
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    if (error.code === 'P2025') return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({ error: 'Failed to delete service' }, { status: 500 })
  }
}
