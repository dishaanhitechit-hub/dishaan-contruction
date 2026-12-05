import { Inter, Playfair_Display } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata = {
  title: 'Dishaan Hi-tech (India) Pvt. Ltd. | Premium Construction & Infrastructure',
  description: 'Delivering world-class construction, infrastructure development, and project management solutions.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[var(--font-body,var(--font-inter))]">
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  )
}
