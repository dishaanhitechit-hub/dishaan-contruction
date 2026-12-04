import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { adminUserSchema } from '@/lib/validation'
import { hashPassword } from '@/lib/auth/password'

export async function GET() {
  const session = await getSession()
  if (!session || session.role !== 'super_admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const users = await prisma.adminUser.findMany({
    select: { id: true, email: true, name: true, role: true, isActive: true, createdAt: true, lastLoginAt: true },
    orderBy: { createdAt: 'desc' }
  })
  return NextResponse.json(users)
}

export async function POST(request) {
  const session = await getSession()
  if (!session || session.role !== 'super_admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const parsed = adminUserSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })

  const existing = await prisma.adminUser.findUnique({ where: { email: parsed.data.email } })
  if (existing) return NextResponse.json({ error: 'Email already in use' }, { status: 400 })

  const passwordHash = await hashPassword(parsed.data.password)

  const user = await prisma.adminUser.create({
    data: {
      email: parsed.data.email,
      name: parsed.data.name,
      passwordHash,
      role: parsed.data.role || 'content_admin'
    },
    select: { id: true, email: true, name: true, role: true, createdAt: true }
  })

  await prisma.activityLog.create({
    data: { userId: session.userId, action: 'create', entity: 'admin_user', entityId: user.id, details: `Created admin user "${user.name}"` }
  })

  return NextResponse.json(user, { status: 201 })
}
