import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'

export async function GET(request, { params }) {
  const { id } = await params
  const page = await prisma.page.findUnique({
    where: { id },
    include: { sections: { orderBy: { sortOrder: 'asc' } } }
  })
  if (!page) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(page)
}

export async function PUT(request, { params }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const body = await request.json()

  if (body.sections) {
    await prisma.$transaction(async (tx) => {
      await tx.pageSection.deleteMany({ where: { pageId: id } })
      for (const section of body.sections) {
        await tx.pageSection.create({
          data: {
            pageId: id,
            type: section.type,
            config: typeof section.config === 'string' ? section.config : JSON.stringify(section.config || {}),
            sortOrder: section.sortOrder,
            isVisible: section.isVisible !== false
          }
        })
      }
      if (body.title || body.status) {
        const pageData = {}
        if (body.title) pageData.title = body.title
        if (body.status) pageData.status = body.status
        if (body.metaTitle) pageData.metaTitle = body.metaTitle
        if (body.metaDesc) pageData.metaDesc = body.metaDesc
        await tx.page.update({ where: { id }, data: pageData })
      }
    })
  } else {
    await prisma.page.update({ where: { id }, data: body })
  }

  const updated = await prisma.page.findUnique({
    where: { id },
    include: { sections: { orderBy: { sortOrder: 'asc' } } }
  })

  return NextResponse.json(updated)
}

export async function DELETE(request, { params }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  await prisma.pageSection.deleteMany({ where: { pageId: id } })
  await prisma.page.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
