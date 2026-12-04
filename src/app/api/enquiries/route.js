import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { enquirySchema } from '@/lib/validation'

export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const enquiries = await prisma.contactEnquiry.findMany({
    orderBy: { createdAt: 'desc' }
  })
  return NextResponse.json(enquiries)
}

export async function POST(request) {
  try {
    const body = await request.json()
    const parsed = enquirySchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed', details: parsed.error.flatten().fieldErrors }, { status: 400 })
    }

    const enquiry = await prisma.contactEnquiry.create({
      data: parsed.data
    })

    return NextResponse.json(enquiry, { status: 201 })
  } catch (error) {
    console.error('Enquiry error:', error)
    return NextResponse.json({ error: 'Failed to submit enquiry' }, { status: 500 })
  }
}
