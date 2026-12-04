import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'

export async function GET() {
  const pages = await prisma.page.findMany({
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { sections: true } } }
  })
  return NextResponse.json(pages)
}

export async function POST(request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  if (!body.title || !body.slug) return NextResponse.json({ error: 'Title and slug required' }, { status: 400 })

  const page = await prisma.page.create({
    data: {
      title: body.title,
      slug: body.slug,
      status: body.status || 'draft',
      metaTitle: body.metaTitle || body.title,
      metaDesc: body.metaDesc || ''
    }
  })

  await prisma.activityLog.create({
    data: { userId: session.userId, action: 'create', entity: 'page', entityId: page.id, details: `Created page "${page.title}"` }
  })

  return NextResponse.json(page, { status: 201 })
}
