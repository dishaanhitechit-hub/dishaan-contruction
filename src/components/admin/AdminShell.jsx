'use client'

import { useState, useEffect } from 'react'

export default function AdminShell({ children }) {
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('admin-sidebar-collapsed')
      if (saved === 'true') setCollapsed(true)
    } catch {}

    function onStorage(e) {
      if (e.key === 'admin-sidebar-collapsed') {
        setCollapsed(e.newValue === 'true')
      }
    }
    window.addEventListener('storage', onStorage)

    const interval = setInterval(() => {
      try {
        const v = localStorage.getItem('admin-sidebar-collapsed') === 'true'
        setCollapsed(prev => prev !== v ? v : prev)
      } catch {}
    }, 200)

    return () => {
      window.removeEventListener('storage', onStorage)
      clearInterval(interval)
    }
  }, [])

  return (
    <main
      className="flex-1 transition-all duration-200 ease-in-out ml-0 lg:ml-[var(--sidebar-w)]"
      style={{ '--sidebar-w': collapsed ? '56px' : '220px' }}
    >
      <div className="px-4 sm:px-6 py-5 pt-14 lg:pt-5 max-w-[1400px]">
        {children}
      </div>
    </main>
  )
}
