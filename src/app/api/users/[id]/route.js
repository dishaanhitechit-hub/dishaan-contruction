import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { hashPassword } from '@/lib/auth/password'

export async function PUT(request, { params }) {
  const session = await getSession()
  if (!session || session.role !== 'super_admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params
  const body = await request.json()

  const updateData = {}
  if (body.name) updateData.name = body.name
  if (body.email) updateData.email = body.email
  if (body.role) updateData.role = body.role
  if (typeof body.isActive === 'boolean') updateData.isActive = body.isActive
  if (body.password) updateData.passwordHash = await hashPassword(body.password)

  const user = await prisma.adminUser.update({
    where: { id },
    data: updateData,
    select: { id: true, email: true, name: true, role: true, isActive: true }
  })

  return NextResponse.json(user)
}

export async function DELETE(request, { params }) {
  const session = await getSession()
  if (!session || session.role !== 'super_admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params
  if (id === session.userId) {
    return NextResponse.json({ error: 'Cannot delete your own account' }, { status: 400 })
  }

  await prisma.adminUser.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
