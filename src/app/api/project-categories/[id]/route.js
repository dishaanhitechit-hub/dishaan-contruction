import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import slugify from 'slugify'

export async function PUT(request, { params }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const body = await request.json()

  const data = {}
  if (body.name) {
    data.name = body.name.trim()
    data.slug = slugify(data.name, { lower: true, strict: true })
  }
  if (body.sortOrder !== undefined) data.sortOrder = body.sortOrder

  const category = await prisma.projectCategory.update({ where: { id }, data })
  return NextResponse.json(category)
}

export async function DELETE(request, { params }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  await prisma.project.updateMany({ where: { categoryId: id }, data: { categoryId: null } })
  await prisma.projectCategory.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
