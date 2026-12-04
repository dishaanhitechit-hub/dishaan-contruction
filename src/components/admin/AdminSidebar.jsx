'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  LayoutDashboard, FileText, Wrench, Building2, Users, MessageSquare,
  Image, Palette, Settings, Shield, Activity, Briefcase, Newspaper,
  Quote, UserCircle, Navigation, Menu, X, LogOut, Globe, PanelLeftClose, PanelLeft
} from 'lucide-react'

const navGroups = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    ]
  },
  {
    label: 'Content',
    items: [
      { label: 'Pages', href: '/admin/pages', icon: FileText },
      { label: 'Services', href: '/admin/services', icon: Wrench },
      { label: 'Projects', href: '/admin/projects', icon: Building2 },
      { label: 'Clients', href: '/admin/clients', icon: Users },
      { label: 'Testimonials', href: '/admin/testimonials', icon: Quote },
      { label: 'Team', href: '/admin/team', icon: UserCircle },
      { label: 'News', href: '/admin/news', icon: Newspaper },
      { label: 'Careers', href: '/admin/careers', icon: Briefcase },
    ]
  },
  {
    label: 'Communication',
    items: [
      { label: 'Enquiries', href: '/admin/enquiries', icon: MessageSquare },
    ]
  },
  {
    label: 'Website',
    items: [
      { label: 'Media Library', href: '/admin/media', icon: Image },
      { label: 'Navigation', href: '/admin/navigation', icon: Navigation },
      { label: 'Theme', href: '/admin/theme', icon: Palette },
      { label: 'Settings', href: '/admin/settings', icon: Settings },
    ]
  },
  {
    label: 'Admin',
    items: [
      { label: 'Users', href: '/admin/users', icon: Shield },
      { label: 'Activity Log', href: '/admin/activity', icon: Activity },
    ]
  }
]

export default function AdminSidebar({ user }) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('admin-sidebar-collapsed')
      if (saved === 'true') setCollapsed(true)
    } catch {}
  }, [])

  function toggleCollapse() {
    const next = !collapsed
    setCollapsed(next)
    try { localStorage.setItem('admin-sidebar-collapsed', String(next)) } catch {}
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    toast.success('Logged out')
    router.push('/admin/login')
    router.refresh()
  }

  const sidebarContent = (
    <div className="flex flex-col h-full" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      {/* Logo */}
      <div className={`flex items-center border-b border-white/[0.08] ${collapsed ? 'px-0 justify-center h-14' : 'px-5 h-14'}`}>
        <Link href="/admin" className={`flex items-center gap-2.5 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-7 h-7 bg-blue-600 flex items-center justify-center text-white font-semibold text-xs rounded">D</div>
          {!collapsed && (
            <span className="text-[13px] font-semibold text-white tracking-tight">Dishaan CMS</span>
          )}
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {navGroups.map(group => (
          <div key={group.label} className="mb-4">
            {!collapsed && (
              <div className="px-2 mb-1.5 text-[10px] font-medium tracking-wide text-slate-500 select-none">
                {group.label}
              </div>
            )}
            {collapsed && <div className="mb-1 border-t border-white/[0.06] mx-2" />}
            {group.items.map(item => {
              const Icon = item.icon
              const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  title={collapsed ? item.label : undefined}
                  className={`flex items-center gap-2.5 px-2 py-[7px] mb-px text-[13px] rounded transition-colors ${
                    isActive
                      ? 'bg-blue-600/20 text-blue-400 font-medium'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]'
                  } ${collapsed ? 'justify-center' : ''}`}
                >
                  <Icon className="w-[16px] h-[16px] shrink-0" />
                  {!collapsed && item.label}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="border-t border-white/[0.08] p-2 space-y-1">
        <Link
          href="/"
          target="_blank"
          title={collapsed ? 'View website' : undefined}
          className={`flex items-center gap-2 px-2 py-[7px] text-[13px] text-slate-500 hover:text-slate-300 transition-colors rounded hover:bg-white/[0.05] ${collapsed ? 'justify-center' : ''}`}
        >
          <Globe className="w-4 h-4 shrink-0" />
          {!collapsed && 'View website'}
        </Link>
        <div className={`flex items-center ${collapsed ? 'flex-col gap-2 px-0' : 'justify-between px-2'}`}>
          {!collapsed && (
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 bg-slate-700 rounded-full flex items-center justify-center text-[10px] font-medium text-slate-300 shrink-0">
                {user?.name?.charAt(0) || 'A'}
              </div>
              <div className="min-w-0">
                <div className="text-[12px] font-medium text-slate-300 truncate">{user?.name || 'Admin'}</div>
              </div>
            </div>
          )}
          <button onClick={handleLogout} className="text-slate-500 hover:text-slate-300 transition-colors p-1" title="Log out">
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-3 left-3 z-50 p-2 bg-[#1B2430] text-white rounded"
      >
        {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/40 z-40" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-[#1B2430] z-40 transition-all duration-200 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${collapsed ? 'w-14' : 'w-[220px]'}`}
      >
        {sidebarContent}
        {/* Collapse toggle — desktop only */}
        <button
          onClick={toggleCollapse}
          className="hidden lg:flex absolute -right-3 top-[18px] w-6 h-6 bg-[#1B2430] border border-white/10 rounded-full items-center justify-center text-slate-400 hover:text-white transition-colors"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <PanelLeft className="w-3 h-3" /> : <PanelLeftClose className="w-3 h-3" />}
        </button>
      </aside>
    </>
  )
}
