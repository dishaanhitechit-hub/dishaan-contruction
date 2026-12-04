import prisma from '@/lib/db'
import Link from 'next/link'
import { Building2, Wrench, FileText, Image, MessageSquare, Briefcase, Newspaper, Users } from 'lucide-react'

export default async function AdminDashboard() {
  const [
    projectCount, serviceCount, pageCount, mediaCount,
    enquiryCount, applicationCount, articleCount, teamCount,
    recentActivity, recentEnquiries
  ] = await Promise.all([
    prisma.project.count(),
    prisma.service.count(),
    prisma.page.count(),
    prisma.mediaAsset.count(),
    prisma.contactEnquiry.count(),
    prisma.jobApplication.count(),
    prisma.article.count(),
    prisma.teamMember.count(),
    prisma.activityLog.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { name: true } } }
    }),
    prisma.contactEnquiry.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' }
    })
  ])

  const stats = [
    { label: 'Projects', count: projectCount, icon: Building2, href: '/admin/projects', color: 'bg-blue-50 text-blue-600' },
    { label: 'Services', count: serviceCount, icon: Wrench, href: '/admin/services', color: 'bg-amber-50 text-amber-600' },
    { label: 'Pages', count: pageCount, icon: FileText, href: '/admin/pages', color: 'bg-green-50 text-green-600' },
    { label: 'Media', count: mediaCount, icon: Image, href: '/admin/media', color: 'bg-purple-50 text-purple-600' },
    { label: 'Enquiries', count: enquiryCount, icon: MessageSquare, href: '/admin/enquiries', color: 'bg-red-50 text-red-600' },
    { label: 'Applications', count: applicationCount, icon: Briefcase, href: '/admin/careers', color: 'bg-cyan-50 text-cyan-600' },
    { label: 'Articles', count: articleCount, icon: Newspaper, href: '/admin/news', color: 'bg-orange-50 text-orange-600' },
    { label: 'Team', count: teamCount, icon: Users, href: '/admin/team', color: 'bg-indigo-50 text-indigo-600' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome to the Dishaan Infrastructure CMS</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map(stat => {
          const Icon = stat.icon
          return (
            <Link key={stat.label} href={stat.href} className="p-5 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900">{stat.count}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </Link>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Recent Activity</h2>
          {recentActivity.length === 0 ? (
            <p className="text-sm text-gray-400 py-8 text-center">No activity yet</p>
          ) : (
            <div className="space-y-3">
              {recentActivity.map(log => (
                <div key={log.id} className="flex items-start gap-3 text-sm">
                  <div className="w-7 h-7 shrink-0 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium text-gray-500">
                    {log.user?.name?.charAt(0) || '?'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-700 truncate">{log.details || `${log.action} ${log.entity}`}</p>
                    <p className="text-xs text-gray-400">{new Date(log.createdAt).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Enquiries */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-900">Recent Enquiries</h2>
            <Link href="/admin/enquiries" className="text-xs text-amber-600 hover:underline">View all</Link>
          </div>
          {recentEnquiries.length === 0 ? (
            <p className="text-sm text-gray-400 py-8 text-center">No enquiries yet</p>
          ) : (
            <div className="space-y-3">
              {recentEnquiries.map(eq => (
                <div key={eq.id} className="flex items-start justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-medium text-gray-700">{eq.name}</p>
                    <p className="text-xs text-gray-400 truncate">{eq.subject || eq.message.slice(0, 60)}</p>
                  </div>
                  <span className={`shrink-0 px-2 py-0.5 text-xs rounded-full ${
                    eq.status === 'new' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {eq.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-sm font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/services" className="px-4 py-2 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-800">
            Manage Services
          </Link>
          <Link href="/admin/projects" className="px-4 py-2 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-800">
            Manage Projects
          </Link>
          <Link href="/admin/media" className="px-4 py-2 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-800">
            Media Library
          </Link>
          <Link href="/admin/theme" className="px-4 py-2 text-sm bg-gray-900 text-white rounded-lg hover:bg-gray-800">
            Theme Settings
          </Link>
          <Link href="/admin/settings" className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
            Website Settings
          </Link>
        </div>
      </div>
    </div>
  )
}
