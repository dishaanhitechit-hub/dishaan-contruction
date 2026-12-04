import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { clientSchema } from '@/lib/validation'

export async function GET() {
  const clients = await prisma.client.findMany({ orderBy: { sortOrder: 'asc' } })
  return NextResponse.json(clients)
}

export async function POST(request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const parsed = clientSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })

  const client = await prisma.client.create({ data: parsed.data })

  await prisma.activityLog.create({
    data: { userId: session.userId, action: 'create', entity: 'client', entityId: client.id, details: `Created client "${client.name}"` }
  })

  return NextResponse.json(client, { status: 201 })
}
