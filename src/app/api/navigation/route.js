import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'

export async function GET() {
  const items = await prisma.navItem.findMany({ orderBy: { sortOrder: 'asc' } })
  return NextResponse.json(items)
}

export async function PUT(request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const { items } = body

  if (!Array.isArray(items)) {
    return NextResponse.json({ error: 'Items array required' }, { status: 400 })
  }

  await prisma.$transaction(async (tx) => {
    await tx.navItem.deleteMany({})
    for (const item of items) {
      await tx.navItem.create({
        data: {
          label: item.label,
          href: item.href,
          sortOrder: item.sortOrder || 0,
          isExternal: item.isExternal || false,
          parentId: item.parentId || null,
          isVisible: item.isVisible !== false
        }
      })
    }
  })

  await prisma.activityLog.create({
    data: { userId: session.userId, action: 'update', entity: 'navigation', entityId: 'nav', details: `Updated navigation (${items.length} items)` }
  })

  const updated = await prisma.navItem.findMany({ orderBy: { sortOrder: 'asc' } })
  return NextResponse.json(updated)
}
