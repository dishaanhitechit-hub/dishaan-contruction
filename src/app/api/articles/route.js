import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { articleSchema } from '@/lib/validation'

export async function GET() {
  const articles = await prisma.article.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json(articles)
}

export async function POST(request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const parsed = articleSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })

  const data = { ...parsed.data, authorId: session.userId }
  if (data.status === 'published' && !data.publishedAt) {
    data.publishedAt = new Date()
  }

  const article = await prisma.article.create({ data })

  await prisma.activityLog.create({
    data: { userId: session.userId, action: 'create', entity: 'article', entityId: article.id, details: `Created article "${article.title}"` }
  })

  return NextResponse.json(article, { status: 201 })
}
