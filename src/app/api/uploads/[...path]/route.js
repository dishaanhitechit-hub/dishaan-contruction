import { NextResponse } from 'next/server'
import { readFile, stat } from 'fs/promises'
import { createReadStream } from 'fs'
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

  const resolved = path.resolve(filePath)
  const uploadsDir = path.resolve(path.join(process.cwd(), 'uploads'))
  if (!resolved.startsWith(uploadsDir)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  try {
    const fileStat = await stat(resolved)
    const ext = path.extname(resolved).slice(1).toLowerCase()
    const contentType = MIME_TYPES[ext] || 'application/octet-stream'
    const isVideo = contentType.startsWith('video/')

    const rangeHeader = request.headers.get('range')

    if (isVideo && rangeHeader) {
      const match = rangeHeader.match(/bytes=(\d+)-(\d*)/)
      const start = parseInt(match[1], 10)
      const end = match[2] ? parseInt(match[2], 10) : Math.min(start + 1024 * 1024 - 1, fileStat.size - 1)

      const stream = createReadStream(resolved, { start, end })
      const readable = new ReadableStream({
        start(controller) {
          stream.on('data', chunk => controller.enqueue(chunk))
          stream.on('end', () => controller.close())
          stream.on('error', err => controller.error(err))
        }
      })

      return new NextResponse(readable, {
        status: 206,
        headers: {
          'Content-Type': contentType,
          'Content-Range': `bytes ${start}-${end}/${fileStat.size}`,
          'Content-Length': String(end - start + 1),
          'Accept-Ranges': 'bytes',
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      })
    }

    if (isVideo) {
      const stream = createReadStream(resolved)
      const readable = new ReadableStream({
        start(controller) {
          stream.on('data', chunk => controller.enqueue(chunk))
          stream.on('end', () => controller.close())
          stream.on('error', err => controller.error(err))
        }
      })

      return new NextResponse(readable, {
        headers: {
          'Content-Type': contentType,
          'Content-Length': String(fileStat.size),
          'Accept-Ranges': 'bytes',
          'Cache-Control': 'public, max-age=31536000, immutable'
        }
      })
    }

    const buffer = await readFile(resolved)
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': contentType,
        'Content-Length': String(fileStat.size),
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    })
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
}
