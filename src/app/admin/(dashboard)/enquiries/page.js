'use client'

import { useState, useEffect } from 'react'
import { Loader2, Mail, Eye } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { format } from 'date-fns'

export default function EnquiriesAdmin() {
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetch('/api/enquiries').then(r => r.json()).then(data => {
      setEnquiries(data)
      setLoading(false)
    })
  }, [])

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-slate-800">Contact Enquiries</h1>
        <p className="text-[13px] text-slate-500 mt-0.5">Messages from the contact form</p>
      </div>

      <div className="bg-white border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>
        ) : enquiries.length === 0 ? (
          <div className="text-center py-20">
            <Mail className="w-10 h-10 mx-auto mb-3 text-gray-300" />
            <p className="text-[13px] text-slate-400">No enquiries yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Name</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Email</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden lg:table-cell">Subject</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Status</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Date</th>
                <th className="text-right text-[11px] font-medium text-slate-500 px-4 py-2.5">View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {enquiries.map(eq => (
                <tr key={eq.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-2.5 text-[13px] font-medium text-slate-800">{eq.name}</td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{eq.email}</td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden lg:table-cell">{eq.subject || '—'}</td>
                  <td className="px-4 py-2.5">
                    <span className={`px-1.5 py-0.5 text-[11px] font-medium rounded-sm ${eq.status === 'new' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'}`}>
                      {eq.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{format(new Date(eq.createdAt), 'MMM d, yyyy')}</td>
                  <td className="px-4 py-2.5 text-right">
                    <button onClick={() => setSelected(eq)} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"><Eye className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        )}
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enquiry from {selected?.name}</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4 text-sm">
              <div><span className="font-medium text-slate-500">Email:</span> <span className="text-gray-900">{selected.email}</span></div>
              {selected.phone && <div><span className="font-medium text-slate-500">Phone:</span> <span className="text-gray-900">{selected.phone}</span></div>}
              {selected.subject && <div><span className="font-medium text-slate-500">Subject:</span> <span className="text-gray-900">{selected.subject}</span></div>}
              <div>
                <span className="font-medium text-slate-500 block mb-1">Message:</span>
                <p className="text-gray-900 whitespace-pre-wrap bg-gray-50 p-4 rounded-lg">{selected.message}</p>
              </div>
              <div className="text-[11px] text-slate-400">Received: {format(new Date(selected.createdAt), 'MMMM d, yyyy h:mm a')}</div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
