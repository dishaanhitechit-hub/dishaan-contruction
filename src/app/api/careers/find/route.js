import { NextResponse } from 'next/server'
import { findApplication, visitorIp } from '@/lib/careers'

export async function POST(request) {
  const body = await request.json().catch(() => ({}))
  try {
    const { status, message, key } = await findApplication(body?.applicationId, body?.email, visitorIp(request))
    if (status === 200 && key) return NextResponse.json({ key })
    if ([400, 404, 429].includes(status) && message) return NextResponse.json({ error: message }, { status })
    console.error('Careers: ERP refused a tracking request with status', status)
  } catch (error) {
    console.error('Careers: tracking request failed:', error.message)
  }
  return NextResponse.json({ error: 'Tracking is not available just now. Please try again in a few minutes.' }, { status: 502 })
}
