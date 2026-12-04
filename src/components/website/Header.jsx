'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ExternalLink } from 'lucide-react'

export default function Header({ navItems = [], settings = {} }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const companyName = settings.company_name || 'Dishaan Infrastructure'
  const erpEnabled = settings.erp_portal_enabled === 'true'
  const erpUrl = settings.erp_portal_url
  const erpLabel = settings.erp_portal_label || 'Employee Portal'
  const showErpHeader = erpEnabled && erpUrl && settings.erp_portal_header === 'true'
  const showAdminHeader = settings.admin_login_header === 'true'

  const headerBg = scrolled || !isHome
    ? 'bg-[var(--color-header-bg,rgba(2,44,66,0.95))] backdrop-blur-md shadow-lg'
    : 'bg-transparent'

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBg}`}>
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 flex items-center justify-center text-white font-bold text-lg" style={{
              backgroundColor: 'var(--color-accent, #ED8B00)',
              borderRadius: 'var(--radius-base, 2px)'
            }}>
              {companyName.charAt(0)}
            </div>
            <div className="text-white">
              <div className="text-lg font-medium tracking-tight leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                {companyName.split(' ')[0]}
              </div>
              {companyName.split(' ').length > 1 && (
                <div className="text-[10px] tracking-[0.2em] uppercase opacity-60 leading-tight" style={{ fontFamily: 'var(--font-body)' }}>
                  {companyName.split(' ').slice(1).join(' ')}
                </div>
              )}
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" style={{ fontFamily: 'var(--font-nav, var(--font-body))' }}>
            {navItems.map(item => (
              <Link
                key={item.id}
                href={item.href}
                className={`px-4 py-2 text-sm transition-colors duration-200 ${
                  pathname === item.href
                    ? 'text-white'
                    : 'text-white/60 hover:text-white'
                }`}
                style={{ fontWeight: 400 }}
              >
                {item.label}
              </Link>
            ))}

            {showErpHeader && (
              <a
                href={erpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 text-xs text-white/40 hover:text-white/70 transition-colors flex items-center gap-1"
              >
                {erpLabel}
                <ExternalLink className="w-3 h-3" />
              </a>
            )}

            {showAdminHeader && (
              <Link
                href="/admin/login"
                className="px-3 py-2 text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                Admin
              </Link>
            )}

            <Link
              href="/contact"
              className="ml-4 px-6 py-2.5 text-sm font-medium text-white hover:brightness-110 transition-all duration-200"
              style={{
                backgroundColor: 'var(--color-accent, #ED8B00)',
                borderRadius: 'var(--radius-button, 4px)'
              }}
            >
              Get a Quote
            </Link>
          </nav>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-white"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${mobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
        style={{ background: 'rgba(2, 44, 66, 0.98)', backdropFilter: 'blur(16px)' }}
      >
        <nav className="px-6 py-6 flex flex-col gap-1 border-t border-white/10">
          {navItems.map(item => (
            <Link
              key={item.id}
              href={item.href}
              className={`px-4 py-3 text-base transition-colors ${
                pathname === item.href ? 'text-white bg-white/5' : 'text-white/60'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-4 px-6 py-3 text-center text-sm font-medium text-white"
            style={{
              backgroundColor: 'var(--color-accent, #ED8B00)',
              borderRadius: 'var(--radius-button, 4px)'
            }}
          >
            Get a Quote
          </Link>
          {showErpHeader && (
            <a
              href={erpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 px-4 py-2 text-xs text-white/40 flex items-center gap-1"
            >
              {erpLabel} <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </nav>
      </div>
    </header>
  )
}
