import prisma from '@/lib/db'
import { defaultTheme } from '@/config/theme-presets'

export async function getActiveTheme() {
  try {
    const active = await prisma.themeConfig.findFirst({
      where: { isActive: true }
    })
    if (active) {
      return JSON.parse(active.config)
    }
  } catch {}
  return defaultTheme.config
}

export function themeToCssVariables(theme) {
  if (!theme) return ''
  const vars = []
  const { colors, typography, design } = theme

  if (colors) {
    Object.entries(colors).forEach(([key, value]) => {
      const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase()
      vars.push(`--color-${cssKey}: ${value}`)
    })
  }

  if (typography) {
    if (typography.headingFont) vars.push(`--font-heading: '${typography.headingFont}', sans-serif`)
    if (typography.bodyFont) vars.push(`--font-body: '${typography.bodyFont}', sans-serif`)
    if (typography.navFont) vars.push(`--font-nav: '${typography.navFont}', sans-serif`)
    if (typography.baseFontSize) vars.push(`--font-size-base: ${typography.baseFontSize}`)
    if (typography.headingWeight) vars.push(`--font-weight-heading: ${typography.headingWeight}`)
    if (typography.bodyWeight) vars.push(`--font-weight-body: ${typography.bodyWeight}`)
  }

  if (design) {
    if (design.borderRadius) vars.push(`--radius-base: ${design.borderRadius}`)
    if (design.buttonRadius) vars.push(`--radius-button: ${design.buttonRadius}`)
    if (design.containerWidth) vars.push(`--container-width: ${design.containerWidth}`)
    if (design.sectionSpacing) vars.push(`--section-spacing: ${design.sectionSpacing}`)
  }

  return `:root { ${vars.join('; ')} }`
}

export async function getSiteSettings() {
  try {
    const settings = await prisma.siteSetting.findMany()
    const map = {}
    settings.forEach(s => { map[s.key] = s.value })
    return map
  } catch {
    return {}
  }
}

export async function getNavItems(location = 'header') {
  try {
    return await prisma.navItem.findMany({
      where: { location, isEnabled: true },
      orderBy: { sortOrder: 'asc' }
    })
  } catch {
    return []
  }
}
