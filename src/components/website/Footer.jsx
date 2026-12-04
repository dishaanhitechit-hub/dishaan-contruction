'use client'

import Link from 'next/link'
import { ExternalLink, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer({ settings = {}, footerConfig = null }) {
  const companyName = settings.company_name || 'Dishaan Infrastructure'
  const address = settings.company_address || ''
  const phone = settings.company_phone || ''
  const email = settings.company_email || ''
  const copyright = settings.copyright_text || `© ${new Date().getFullYear()} ${companyName}. All rights reserved.`

  const erpEnabled = settings.erp_portal_enabled === 'true'
  const erpUrl = settings.erp_portal_url
  const erpLabel = settings.erp_portal_label || 'Employee Portal'
  const showErpFooter = erpEnabled && erpUrl && settings.erp_portal_footer === 'true'
  const showAdminFooter = settings.admin_login_footer !== 'false'

  let columns = []
  try {
    const config = footerConfig ? JSON.parse(footerConfig.config) : null
    columns = config?.columns || []
  } catch {}

  return (
    <footer className="bg-[var(--color-footer-bg,#111827)] text-white">
      <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[var(--color-accent,#D97706)] flex items-center justify-center text-white font-bold text-lg" style={{ borderRadius: 'var(--radius-base, 2px)' }}>
                {companyName.charAt(0)}
              </div>
              <div>
                <div className="text-lg font-semibold tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                  {companyName}
                </div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-sm">
              {settings.company_description || 'Building Tomorrow\'s Infrastructure Today'}
            </p>
            <div className="space-y-3">
              {address && (
                <div className="flex items-start gap-3 text-sm text-white/60">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-white/40" />
                  <span>{address}</span>
                </div>
              )}
              {phone && (
                <div className="flex items-center gap-3 text-sm text-white/60">
                  <Phone className="w-4 h-4 shrink-0 text-white/40" />
                  <a href={`tel:${phone}`} className="hover:text-white transition-colors">{phone}</a>
                </div>
              )}
              {email && (
                <div className="flex items-center gap-3 text-sm text-white/60">
                  <Mail className="w-4 h-4 shrink-0 text-white/40" />
                  <a href={`mailto:${email}`} className="hover:text-white transition-colors">{email}</a>
                </div>
              )}
            </div>
          </div>

          {/* Footer Columns */}
          {columns.map((col, i) => (
            <div key={i}>
              <h4 className="text-sm font-semibold tracking-wide uppercase text-white/90 mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links?.map((link, j) => (
                  <li key={j}>
                    <Link href={link.href} className="text-sm text-white/50 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">{copyright}</p>
          <div className="flex items-center gap-6">
            {showAdminFooter && (
              <Link href="/admin/login" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                Admin Login
              </Link>
            )}
            {showErpFooter && (
              <a
                href={erpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/30 hover:text-white/60 transition-colors flex items-center gap-1"
              >
                {erpLabel}
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
