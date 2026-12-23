import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { jobApplicationSchema, MAX_CV_BYTES } from '@/lib/validation'
import { sendApplication } from '@/lib/careers'

const TRY_LATER = 'Your application could not be sent just now. Please try again in a few minutes.'
const MAX_BODY_BYTES = MAX_CV_BYTES + 256 * 1024

const fail = (error, status) => NextResponse.json({ error }, { status })

// Applications go straight to HRMS; nothing is stored on the website.
export async function POST(request) {
  const length = Number(request.headers.get('content-length'))
  if (!length || length > MAX_BODY_BYTES) return fail('Your CV must be 10 MB or smaller.', 413)

  let form
  try {
    form = await request.formData()
  } catch {
    return fail('The form could not be read. Please try again.', 400)
  }

  // hidden field that only bots fill in
  if (form.get('company_site')) return NextResponse.json({ message: 'Application received.' }, { status: 201 })

  const parsed = jobApplicationSchema.safeParse({
    jobId: form.get('jobId'),
    name: form.get('name'),
    email: form.get('email'),
    phone: form.get('phone'),
    coverLetter: form.get('coverLetter') || '',
    assessmentAnswer: form.get('assessmentAnswer') || '',
    consent: form.get('consent') === 'yes'
  })
  if (!parsed.success) return fail(parsed.error.issues[0].message, 400)

  const file = form.get('file')
  if (!file || typeof file === 'string' || !file.size) return fail('Attach your CV.', 400)
  if (file.size > MAX_CV_BYTES) return fail('Your CV must be 10 MB or smaller.', 413)

  const { jobId, name, email, phone, coverLetter, assessmentAnswer } = parsed.data
  const out = new FormData()
  out.append('name', name)
  out.append('email', email)
  out.append('phone', phone)
  out.append('cover_letter', coverLetter)
  out.append('assessment_answer', assessmentAnswer)
  out.append('consent', 'yes')
  out.append('file', file, file.name)

  // set by nginx; the last X-Forwarded-For entry is the one nginx added
  const ip = request.headers.get('x-real-ip')
    || request.headers.get('x-forwarded-for')?.split(',').pop().trim()

  try {
    const { status, message } = await sendApplication(jobId, out, ip)
    if (status === 201) return NextResponse.json({ message }, { status: 201 })
    if ([400, 404, 413, 429, 503].includes(status) && message) return fail(message, status)
    console.error('Careers: ERP refused an application with status', status)
  } catch (error) {
    console.error('Careers: application could not be sent:', error.message)
  }
  return fail(TRY_LATER, 502)
}

// Applications received before the form was connected to HRMS
export async function GET() {
  const session = await getSession()
  if (!session) return fail('Unauthorized', 401)

  const applications = await prisma.jobApplication.findMany({
    orderBy: { createdAt: 'desc' },
    include: { position: { select: { title: true } } }
  })
  return NextResponse.json(applications)
}
