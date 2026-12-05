'use client'

import { useState, useEffect } from 'react'
import { Loader2, ChevronLeft, ChevronRight } from 'lucide-react'
import { format } from 'date-fns'

const actionColors = {
  create: 'bg-emerald-50 text-emerald-700',
  update: 'bg-blue-100 text-blue-700',
  delete: 'bg-red-100 text-red-700',
  login: 'bg-amber-100 text-amber-700'
}

export default function ActivityAdmin() {
  const [data, setData] = useState({ logs: [], total: 0, page: 1, pages: 1 })
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  async function fetchLogs(p) {
    setLoading(true)
    const res = await fetch(`/api/activity?page=${p}`)
    setData(await res.json())
    setLoading(false)
  }

  useEffect(() => { fetchLogs(page) }, [page])

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-slate-800">Activity Log</h1>
        <p className="text-[13px] text-slate-500 mt-0.5">{data.total} total events</p>
      </div>

      <div className="bg-white border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>
        ) : data.logs.length === 0 ? (
          <div className="text-center py-20 text-[13px] text-slate-400">No activity recorded yet</div>
        ) : (
          <>
            <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">User</th>
                  <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Action</th>
                  <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Entity</th>
                  <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden lg:table-cell">Details</th>
                  <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.logs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-2.5">
                      <div className="text-[13px] font-medium text-slate-800">{log.user?.name || 'System'}</div>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className={`px-1.5 py-0.5 text-[11px] font-medium rounded-sm ${actionColors[log.action] || 'bg-slate-100 text-slate-500'}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{log.entity}</td>
                    <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden lg:table-cell max-w-xs truncate">{log.details || '—'}</td>
                    <td className="px-4 py-2.5 text-[11px] text-slate-400">{format(new Date(log.createdAt), 'MMM d, h:mm a')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>

            {data.pages > 1 && (
              <div className="flex items-center justify-between px-4 py-2.5 border-t bg-gray-50">
                <span className="text-[11px] text-slate-500">Page {data.page} of {data.pages}</span>
                <div className="flex items-center gap-2">
                  <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1 text-gray-400 hover:text-gray-700 disabled:opacity-30">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button onClick={() => setPage(p => Math.min(data.pages, p + 1))} disabled={page >= data.pages} className="p-1 text-gray-400 hover:text-gray-700 disabled:opacity-30">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
