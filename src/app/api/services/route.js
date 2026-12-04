import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { serviceSchema } from '@/lib/validation'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')
  const where = status ? { status } : {}

  const services = await prisma.service.findMany({
    where,
    orderBy: { sortOrder: 'asc' }
  })
  return NextResponse.json(services)
}

export async function POST(request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const parsed = serviceSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed', details: parsed.error.flatten().fieldErrors }, { status: 400 })
    }

    const service = await prisma.service.create({ data: parsed.data })

    await prisma.activityLog.create({
      data: { userId: session.user.id, action: 'create', entity: 'service', entityId: service.id, details: `Created service: ${service.title}` }
    })

    return NextResponse.json(service, { status: 201 })
  } catch (error) {
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'A service with this slug already exists' }, { status: 409 })
    }
    return NextResponse.json({ error: 'Failed to create service' }, { status: 500 })
  }
}
