import { NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import path from 'path'

const MIME_TYPES = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  mp4: 'video/mp4',
  webm: 'video/webm',
  gif: 'image/gif'
}

export async function GET(request, { params }) {
  const { path: segments } = await params
  const filePath = path.join(process.cwd(), 'uploads', ...segments)

  // Prevent directory traversal
  const resolved = path.resolve(filePath)
  const uploadsDir = path.resolve(path.join(process.cwd(), 'uploads'))
  if (!resolved.startsWith(uploadsDir)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  try {
    const buffer = await readFile(resolved)
    const ext = path.extname(resolved).slice(1).toLowerCase()
    const contentType = MIME_TYPES[ext] || 'application/octet-stream'

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    })
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
}
