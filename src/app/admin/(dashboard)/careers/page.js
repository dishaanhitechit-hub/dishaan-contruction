'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Eye, Loader2, Info } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { format } from 'date-fns'

export default function CareersAdmin() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedApp, setSelectedApp] = useState(null)

  useEffect(() => {
    fetch('/api/careers')
      .then(res => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then(setApplications)
      .catch(() => toast.error('Applications could not be loaded'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-slate-800">Careers</h1>
        <p className="text-[13px] text-slate-500 mt-0.5">Vacancies and new applications are managed in HRMS</p>
      </div>

      <div className="flex gap-3 p-4 mb-6 bg-white border border-slate-200/80 text-[13px] text-slate-600">
        <Info className="w-4 h-4 mt-0.5 shrink-0 text-blue-600" />
        <p>
          To add, change or remove a vacancy, open Recruitment in HRMS and use <b>Show on website</b>.
          The careers page follows within about a minute. People who apply appear in Recruitment as candidates.
        </p>
      </div>

      <h2 className="text-[13px] font-semibold text-slate-800 mb-2">Older applications ({applications.length})</h2>
      {loading ? (
        <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>
      ) : (
        <div className="bg-white border border-slate-200/80 overflow-hidden">
          {applications.length === 0 ? (
            <div className="text-center py-20 text-[13px] text-slate-400">No older applications</div>
          ) : (
            <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Applicant</th>
                  <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Position</th>
                  <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Status</th>
                  <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Date</th>
                  <th className="text-right text-[11px] font-medium text-slate-500 px-4 py-2.5">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {applications.map(app => (
                  <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-2.5">
                      <div className="text-[13px] font-medium text-slate-800">{app.name}</div>
                      <div className="text-[11px] text-slate-400">{app.email}</div>
                    </td>
                    <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{app.position?.title || '—'}</td>
                    <td className="px-4 py-2.5">
                      <span className={`px-1.5 py-0.5 text-[11px] font-medium rounded-sm ${app.status === 'new' ? 'bg-amber-100 text-amber-700' : app.status === 'reviewed' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{format(new Date(app.createdAt), 'MMM d, yyyy')}</td>
                    <td className="px-4 py-2.5 text-right">
                      <button onClick={() => setSelectedApp(app)} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"><Eye className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          )}
        </div>
      )}

      <Dialog open={!!selectedApp} onOpenChange={() => setSelectedApp(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Application from {selectedApp?.name}</DialogTitle></DialogHeader>
          {selectedApp && (
            <div className="space-y-3 text-sm">
              <div><span className="font-medium text-slate-500">Email:</span> {selectedApp.email}</div>
              {selectedApp.phone && <div><span className="font-medium text-slate-500">Phone:</span> {selectedApp.phone}</div>}
              <div><span className="font-medium text-slate-500">Position:</span> {selectedApp.position?.title}</div>
              {selectedApp.resumeUrl && <div><a href={selectedApp.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">View Resume</a></div>}
              {selectedApp.coverLetter && (
                <div>
                  <span className="font-medium text-slate-500 block mb-1">Cover Letter:</span>
                  <p className="whitespace-pre-wrap bg-gray-50 p-3 rounded-lg text-gray-700">{selectedApp.coverLetter}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
