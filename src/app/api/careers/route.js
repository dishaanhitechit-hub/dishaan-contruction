import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { jobApplicationSchema } from '@/lib/validation'

export async function POST(request) {
  try {
    const body = await request.json()
    const parsed = jobApplicationSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed', details: parsed.error.flatten().fieldErrors }, { status: 400 })
    }

    const application = await prisma.jobApplication.create({
      data: {
        ...parsed.data,
        resumeUrl: body.resumeUrl || null
      }
    })

    return NextResponse.json(application, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit application' }, { status: 500 })
  }
}

export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const applications = await prisma.jobApplication.findMany({
    orderBy: { createdAt: 'desc' },
    include: { position: { select: { title: true } } }
  })
  return NextResponse.json(applications)
}
