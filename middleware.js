import { NextResponse } from 'next/server'
import { jwtVerify } from 'jose'

const COOKIE_NAME = 'admin_session'

const PUBLIC_API_PREFIXES = [
  '/api/auth/',
  '/api/enquiries',
  '/api/careers',
  '/api/media',
  '/api/uploads/',
]

function isPublicApi(pathname) {
  if (pathname.startsWith('/api/')) {
    const method = 'GET'
    return PUBLIC_API_PREFIXES.some(prefix => pathname.startsWith(prefix))
  }
  return false
}

async function verifyToken(request) {
  const token = request.cookies.get(COOKIE_NAME)?.value
  if (!token) return false
  try {
    const secret = new TextEncoder().encode(process.env.SESSION_SECRET || 'fallback-dev-secret')
    await jwtVerify(token, secret)
    return true
  } catch {
    return false
  }
}

export async function middleware(request) {
  const { pathname } = request.nextUrl

  if (pathname === '/admin/login') {
    if (await verifyToken(request)) {
      return NextResponse.redirect(new URL('/admin', request.url))
    }
    return NextResponse.next()
  }

  if (pathname.startsWith('/admin')) {
    if (!(await verifyToken(request))) {
      const loginUrl = new URL('/admin/login', request.url)
      loginUrl.searchParams.set('from', pathname)
      return NextResponse.redirect(loginUrl)
    }
    return NextResponse.next()
  }

  if (pathname.startsWith('/api/') && !isPublicApi(pathname)) {
    if (!(await verifyToken(request))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/api/:path*']
}
