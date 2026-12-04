import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'

export async function GET(request, { params }) {
  const { id } = await params
  const position = await prisma.jobPosition.findUnique({ where: { id } })
  if (!position) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(position)
}

export async function PUT(request, { params }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const body = await request.json()
  const position = await prisma.jobPosition.update({ where: { id }, data: body })
  return NextResponse.json(position)
}

export async function DELETE(request, { params }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  await prisma.jobPosition.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
