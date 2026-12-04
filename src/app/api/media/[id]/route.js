import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { unlink } from 'fs/promises'
import { join } from 'path'

export async function DELETE(request, { params }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const asset = await prisma.mediaAsset.findUnique({ where: { id } })
  if (!asset) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  if (asset.url?.startsWith('/uploads/')) {
    try {
      await unlink(join(process.cwd(), 'public', asset.url))
    } catch {}
  }

  await prisma.mediaAsset.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
