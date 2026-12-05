import Header from '@/components/website/Header'
import Footer from '@/components/website/Footer'
import { getActiveTheme, themeToCssVariables, getSiteSettings, getNavItems } from '@/lib/theme'
import { getGoogleFontsUrl } from '@/lib/google-fonts'
import prisma from '@/lib/db'

export async function generateMetadata() {
  const settings = await getSiteSettings()
  return {
    title: settings.website_title || 'Dishaan Hi-tech (India) Pvt. Ltd.',
    description: settings.meta_description || 'Premium Construction & Infrastructure',
  }
}

export default async function WebsiteLayout({ children }) {
  const theme = await getActiveTheme()
  const settings = await getSiteSettings()
  const navItems = await getNavItems('header')
  const cssVars = themeToCssVariables(theme)
  const fontsUrl = getGoogleFontsUrl(theme)

  let footerConfig = null
  try {
    footerConfig = await prisma.footerConfig.findFirst()
  } catch {}

  return (
    <>
      {fontsUrl && (
        <>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href={fontsUrl} rel="stylesheet" />
        </>
      )}
      <style dangerouslySetInnerHTML={{ __html: cssVars }} />
      <Header navItems={navItems} settings={settings} />
      <main className="min-h-screen">{children}</main>
      <Footer settings={settings} footerConfig={footerConfig} />
    </>
  )
}
