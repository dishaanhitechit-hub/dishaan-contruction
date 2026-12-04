'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  LayoutDashboard, FileText, Wrench, Building2, Users, MessageSquare,
  Image, Palette, Settings, Shield, Activity, Briefcase, Newspaper,
  Quote, UserCircle, Navigation, Menu, X, LogOut, ChevronDown, Globe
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
    label: 'Administration',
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

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    toast.success('Logged out')
    router.push('/admin/login')
    router.refresh()
  }

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-800">
        <Link href="/admin" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-amber-600 flex items-center justify-center text-white font-bold text-sm rounded">D</div>
          <div>
            <div className="text-sm font-semibold text-white">Dishaan CMS</div>
            <div className="text-[10px] text-gray-400">Content Management</div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {navGroups.map(group => (
          <div key={group.label} className="mb-6">
            <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
              {group.label}
            </div>
            {group.items.map(item => {
              const Icon = item.icon
              const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 mb-0.5 text-sm rounded-md transition-colors ${
                    isActive
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* View Site + User */}
      <div className="border-t border-gray-800 p-4 space-y-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 px-3 py-2 text-xs text-gray-400 hover:text-white transition-colors rounded-md hover:bg-gray-800/50"
        >
          <Globe className="w-4 h-4" />
          View Website
        </Link>
        <div className="flex items-center justify-between px-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gray-700 rounded-full flex items-center justify-center text-xs font-medium text-gray-300">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div>
              <div className="text-xs font-medium text-gray-300">{user?.name || 'Admin'}</div>
              <div className="text-[10px] text-gray-500 capitalize">{user?.role?.replace('_', ' ')}</div>
            </div>
          </div>
          <button onClick={handleLogout} className="text-gray-500 hover:text-white transition-colors" title="Logout">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gray-900 text-white rounded-lg shadow-lg"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-gray-900 z-40 transition-transform duration-300 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        {sidebarContent}
      </aside>
    </>
  )
}
