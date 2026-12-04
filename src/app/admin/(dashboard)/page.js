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
    { label: 'Projects', count: projectCount, icon: Building2, href: '/admin/projects' },
    { label: 'Services', count: serviceCount, icon: Wrench, href: '/admin/services' },
    { label: 'Pages', count: pageCount, icon: FileText, href: '/admin/pages' },
    { label: 'Media', count: mediaCount, icon: Image, href: '/admin/media' },
    { label: 'Enquiries', count: enquiryCount, icon: MessageSquare, href: '/admin/enquiries' },
    { label: 'Applications', count: applicationCount, icon: Briefcase, href: '/admin/careers' },
    { label: 'Articles', count: articleCount, icon: Newspaper, href: '/admin/news' },
    { label: 'Team', count: teamCount, icon: Users, href: '/admin/team' },
  ]

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-slate-800">Dashboard</h1>
        <p className="text-[13px] text-slate-500 mt-0.5">Content overview</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {stats.map(stat => {
          const Icon = stat.icon
          return (
            <Link key={stat.label} href={stat.href} className="bg-white border border-slate-200/80 p-4 hover:border-slate-300 transition-colors group">
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
              </div>
              <div className="text-xl font-semibold text-slate-800 tabular-nums">{stat.count}</div>
              <div className="text-[12px] text-slate-500 mt-0.5">{stat.label}</div>
            </Link>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200/80">
          <div className="px-4 py-3 border-b border-slate-100">
            <h2 className="text-[13px] font-semibold text-slate-700">Recent activity</h2>
          </div>
          <div className="p-4">
            {recentActivity.length === 0 ? (
              <p className="text-[13px] text-slate-400 py-6 text-center">No activity yet</p>
            ) : (
              <div className="space-y-2.5">
                {recentActivity.map(log => (
                  <div key={log.id} className="flex items-start gap-2.5 text-[13px]">
                    <div className="w-6 h-6 shrink-0 bg-slate-100 rounded-full flex items-center justify-center text-[10px] font-medium text-slate-500 mt-0.5">
                      {log.user?.name?.charAt(0) || '?'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-600 truncate">{log.details || `${log.action} ${log.entity}`}</p>
                      <p className="text-[11px] text-slate-400">{new Date(log.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white border border-slate-200/80">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-[13px] font-semibold text-slate-700">Recent enquiries</h2>
            <Link href="/admin/enquiries" className="text-[12px] text-blue-600 hover:text-blue-700">View all</Link>
          </div>
          <div className="p-4">
            {recentEnquiries.length === 0 ? (
              <p className="text-[13px] text-slate-400 py-6 text-center">No enquiries yet</p>
            ) : (
              <div className="space-y-2.5">
                {recentEnquiries.map(eq => (
                  <div key={eq.id} className="flex items-start justify-between gap-3 text-[13px]">
                    <div className="min-w-0">
                      <p className="font-medium text-slate-700">{eq.name}</p>
                      <p className="text-[12px] text-slate-400 truncate">{eq.subject || eq.message.slice(0, 60)}</p>
                    </div>
                    <span className={`shrink-0 px-1.5 py-0.5 text-[11px] rounded-sm font-medium ${
                      eq.status === 'new' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {eq.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
