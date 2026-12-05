import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth/session'
import AdminSidebar from '@/components/admin/AdminSidebar'
import AdminShell from '@/components/admin/AdminShell'

export const metadata = {
  title: 'Admin Dashboard | Dishaan Hi-tech (India) Pvt. Ltd.',
}

export default async function AdminDashboardLayout({ children }) {
  const session = await getSession()

  if (!session) {
    redirect('/admin/login')
  }

  return (
    <div className="flex min-h-screen bg-[#F8F9FA]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      <AdminSidebar user={session.user} />
      <AdminShell>{children}</AdminShell>
    </div>
  )
}
