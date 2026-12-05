
import { writeFile, unlink, mkdir } from 'fs/promises'
import path from 'path'
import { v4 as uuid } from 'uuid'

// Local: <project>/uploads
// Production: configured through UPLOAD_DIR
const UPLOAD_DIR = path.resolve(
  process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads')
)

const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml'
]

const ALLOWED_VIDEO_TYPES = [
  'video/mp4',
  'video/webm'
]

const MAX_FILE_SIZE = 50 * 1024 * 1024

// Shared path for upload and file-serving APIs
export function getUploadDir() {
  return UPLOAD_DIR
}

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

  const ext = path.extname(file.name).toLowerCase()

  if (!ext || ext.length > 10) {
    throw new Error('Invalid file extension.')
  }

  const filename = `${uuid()}${ext}`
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
  if (!url || typeof url !== 'string') return

  // Only allow files inside our expected upload folders.
  const match = url.match(/^\/uploads\/(images|videos)\/([^/]+)$/)

  if (!match) {
    throw new Error('Invalid upload file URL.')
  }

  const [, subfolder, filename] = match

  if (
    filename === '.' ||
    filename === '..' ||
    path.basename(filename) !== filename
  ) {
    throw new Error('Invalid upload filename.')
  }

  const filePath = path.resolve(UPLOAD_DIR, subfolder, filename)
  const relativePath = path.relative(UPLOAD_DIR, filePath)

  if (
    relativePath.startsWith('..') ||
    path.isAbsolute(relativePath)
  ) {
    throw new Error('Invalid upload file path.')
  }

  try {
    await unlink(filePath)
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error
    }
  }
}

export function getFileUrl(url) {
  if (!url) return null
  if (url.startsWith('http')) return url
  return url
}
