import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import slugify from 'slugify'

export async function GET() {
  const categories = await prisma.projectCategory.findMany({
    orderBy: { sortOrder: 'asc' },
    include: { _count: { select: { projects: true } } }
  })
  return NextResponse.json(categories)
}

export async function POST(request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const name = body.name?.trim()
  if (!name) return NextResponse.json({ error: 'Name required' }, { status: 400 })

  try {
    const category = await prisma.projectCategory.create({
      data: {
        name,
        slug: slugify(name, { lower: true, strict: true }),
        sortOrder: body.sortOrder || 0
      }
    })
    return NextResponse.json(category, { status: 201 })
  } catch (error) {
    if (error.code === 'P2002') return NextResponse.json({ error: 'Category already exists' }, { status: 409 })
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 })
  }
}
