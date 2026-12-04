import { NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { getSession } from '@/lib/auth/session'

export async function GET() {
  const themes = await prisma.themeConfig.findMany({
    orderBy: { createdAt: 'asc' }
  })
  return NextResponse.json(themes.map(t => ({
    ...t,
    config: JSON.parse(t.config)
  })))
}

export async function POST(request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const { name, config, setActive } = body

    const theme = await prisma.themeConfig.create({
      data: {
        name,
        config: JSON.stringify(config),
        isActive: false,
        isPreset: false
      }
    })

    if (setActive) {
      await prisma.themeConfig.updateMany({ data: { isActive: false } })
      await prisma.themeConfig.update({ where: { id: theme.id }, data: { isActive: true } })
    }

    return NextResponse.json({ ...theme, config })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create theme' }, { status: 500 })
  }
}

export async function PUT(request) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    const { id, config, setActive } = body

    if (setActive) {
      await prisma.themeConfig.updateMany({ data: { isActive: false } })
      await prisma.themeConfig.update({
        where: { id },
        data: { isActive: true, ...(config ? { config: JSON.stringify(config) } : {}) }
      })
    } else if (config) {
      await prisma.themeConfig.update({
        where: { id },
        data: { config: JSON.stringify(config) }
      })
    }

    await prisma.activityLog.create({
      data: { userId: session.user.id, action: 'update', entity: 'theme', entityId: id, details: 'Updated theme configuration' }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update theme' }, { status: 500 })
  }
}
