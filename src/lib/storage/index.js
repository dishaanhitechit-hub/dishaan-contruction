import { writeFile, unlink, mkdir } from 'fs/promises'
import path from 'path'
import { v4 as uuid } from 'uuid'

const UPLOAD_DIR = process.env.UPLOAD_DIR || './uploads'

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm']
const MAX_FILE_SIZE = 50 * 1024 * 1024

export async function uploadFile(file) {
  const buffer = Buffer.from(await file.arrayBuffer())

  if (buffer.length > MAX_FILE_SIZE) {
    throw new Error('File too large. Maximum size is 50MB.')
  }

  const mimeType = file.type
  const isImage = ALLOWED_IMAGE_TYPES.includes(mimeType)
  const isVideo = ALLOWED_VIDEO_TYPES.includes(mimeType)

  if (!isImage && !isVideo) {
    throw new Error('Unsupported file type.')
  }

  const ext = file.name.split('.').pop().toLowerCase()
  const filename = `${uuid()}.${ext}`
  const subfolder = isImage ? 'images' : 'videos'
  const dirPath = path.join(UPLOAD_DIR, subfolder)

  await mkdir(dirPath, { recursive: true })

  const filePath = path.join(dirPath, filename)
  await writeFile(filePath, buffer)

  return {
    filename,
    originalName: file.name,
    mimeType,
    size: buffer.length,
    url: `/uploads/${subfolder}/${filename}`
  }
}

export async function deleteFile(url) {
  if (!url || !url.startsWith('/uploads/')) return
  const filePath = path.join(process.cwd(), url)
  try {
    await unlink(filePath)
  } catch {}
}

export function getFileUrl(url) {
  if (!url) return null
  if (url.startsWith('http')) return url
  return url
}
