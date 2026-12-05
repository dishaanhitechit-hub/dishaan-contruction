
import { NextResponse } from 'next/server'
import { readFile, stat } from 'fs/promises'
import { createReadStream } from 'fs'
import path from 'path'
import { getUploadDir } from '@/lib/storage'

export const runtime = 'nodejs'

const MIME_TYPES = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  gif: 'image/gif',
  mp4: 'video/mp4',
  webm: 'video/webm'
}

export async function GET(request, { params }) {
  try {
    const { path: segments } = await params

    // Only allow exactly: /uploads/images/filename or /uploads/videos/filename
    if (
      !Array.isArray(segments) ||
      segments.length !== 2 ||
      !['images', 'videos'].includes(segments[0]) ||
      !segments[1] ||
      path.basename(segments[1]) !== segments[1]
    ) {
      return NextResponse.json({ error: 'Invalid file path' }, { status: 400 })
    }

    const uploadsDir = getUploadDir()
    const resolved = path.resolve(uploadsDir, ...segments)
    const relative = path.relative(uploadsDir, resolved)

    if (
      relative.startsWith('..') ||
      path.isAbsolute(relative)
    ) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const fileStat = await stat(resolved)

    if (!fileStat.isFile()) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    const ext = path.extname(resolved).slice(1).toLowerCase()
    const contentType = MIME_TYPES[ext]

    if (!contentType) {
      return NextResponse.json({ error: 'Unsupported file type' }, { status: 415 })
    }

    const isVideo = contentType.startsWith('video/')
    const rangeHeader = request.headers.get('range')

    // Handle video seeking / partial content
    if (isVideo && rangeHeader) {
      const match = rangeHeader.match(/^bytes=(\d+)-(\d*)$/)

      if (!match) {
        return new NextResponse(null, {
          status: 416,
          headers: {
            'Content-Range': `bytes */${fileStat.size}`
          }
        })
      }

      const start = Number(match[1])
      const requestedEnd = match[2] ? Number(match[2]) : fileStat.size - 1

      if (
        !Number.isSafeInteger(start) ||
        !Number.isSafeInteger(requestedEnd) ||
        start >= fileStat.size ||
        requestedEnd < start
      ) {
        return new NextResponse(null, {
          status: 416,
          headers: {
            'Content-Range': `bytes */${fileStat.size}`
          }
        })
      }

      const end = Math.min(requestedEnd, fileStat.size - 1)
      const stream = createReadStream(resolved, { start, end })

      const readable = new ReadableStream({
        start(controller) {
          stream.on('data', chunk => controller.enqueue(chunk))
          stream.on('end', () => controller.close())
          stream.on('error', error => controller.error(error))
        },
        cancel() {
          stream.destroy()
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

    // Stream videos; read images normally
    if (isVideo) {
      const stream = createReadStream(resolved)

      const readable = new ReadableStream({
        start(controller) {
          stream.on('data', chunk => controller.enqueue(chunk))
          stream.on('end', () => controller.close())
          stream.on('error', error => controller.error(error))
        },
        cancel() {
          stream.destroy()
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
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    console.error('Upload serving error:', error)

    return NextResponse.json(
      { error: 'Failed to serve file' },
      { status: 500 }
    )
  }
}
