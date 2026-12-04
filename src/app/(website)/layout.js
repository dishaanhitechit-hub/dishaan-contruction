import Header from '@/components/website/Header'
import Footer from '@/components/website/Footer'
import { getActiveTheme, themeToCssVariables, getSiteSettings, getNavItems } from '@/lib/theme'
import prisma from '@/lib/db'

export async function generateMetadata() {
  const settings = await getSiteSettings()
  return {
    title: settings.website_title || 'Dishaan Infrastructure',
    description: settings.meta_description || 'Premium Construction & Infrastructure',
  }
}

export default async function WebsiteLayout({ children }) {
  const theme = await getActiveTheme()
  const settings = await getSiteSettings()
  const navItems = await getNavItems('header')
  const cssVars = themeToCssVariables(theme)

  let footerConfig = null
  try {
    footerConfig = await prisma.footerConfig.findFirst()
  } catch {}

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: cssVars }} />
      <Header navItems={navItems} settings={settings} />
      <main className="min-h-screen">{children}</main>
      <Footer settings={settings} footerConfig={footerConfig} />
    </>
  )
}
