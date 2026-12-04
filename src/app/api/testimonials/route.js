import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { testimonialSchema } from '@/lib/validation'

export async function GET() {
  const testimonials = await prisma.testimonial.findMany({
    orderBy: { sortOrder: 'asc' },
    include: { client: { select: { name: true, logo: true } } }
  })
  return NextResponse.json(testimonials)
}

export async function POST(request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const parsed = testimonialSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })

  const testimonial = await prisma.testimonial.create({ data: parsed.data })

  await prisma.activityLog.create({
    data: { userId: session.userId, action: 'create', entity: 'testimonial', entityId: testimonial.id, details: `Added testimonial from "${testimonial.authorName}"` }
  })

  return NextResponse.json(testimonial, { status: 201 })
}
