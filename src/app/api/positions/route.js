import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { jobPositionSchema } from '@/lib/validation'

export async function GET() {
  const positions = await prisma.jobPosition.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json(positions)
}

export async function POST(request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const parsed = jobPositionSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })

  const position = await prisma.jobPosition.create({ data: parsed.data })

  await prisma.activityLog.create({
    data: { userId: session.userId, action: 'create', entity: 'job_position', entityId: position.id, details: `Created position "${position.title}"` }
  })

  return NextResponse.json(position, { status: 201 })
}
