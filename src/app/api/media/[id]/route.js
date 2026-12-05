
import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'
import { deleteFile } from '@/lib/storage'

export const runtime = 'nodejs'

export async function DELETE(request, { params }) {
  const session = await getSession()

  if (!session) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }

  try {
    const { id } = await params

    const asset = await prisma.mediaAsset.findUnique({
      where: { id }
    })

    if (!asset) {
      return NextResponse.json(
        { error: 'Not found' },
        { status: 404 }
      )
    }

    // Delete the physical file using the shared storage configuration
    if (asset.url?.startsWith('/uploads/')) {
      await deleteFile(asset.url)
    }

    // Delete the database record
    await prisma.mediaAsset.delete({
      where: { id }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Media deletion error:', error)

    return NextResponse.json(
      { error: 'Failed to delete media asset' },
      { status: 500 }
    )
  }
}
