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
        <h1 className="text-2xl font-bold text-gray-900">Contact Enquiries</h1>
        <p className="text-sm text-gray-500 mt-1">Messages from the contact form</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-gray-400" /></div>
        ) : enquiries.length === 0 ? (
          <div className="text-center py-20">
            <Mail className="w-10 h-10 mx-auto mb-3 text-gray-300" />
            <p className="text-sm text-gray-400">No enquiries yet</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3">Name</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3 hidden md:table-cell">Email</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3 hidden lg:table-cell">Subject</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3 hidden md:table-cell">Date</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase px-4 py-3">View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {enquiries.map(eq => (
                <tr key={eq.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{eq.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-500 hidden md:table-cell">{eq.email}</td>
                  <td className="px-4 py-3 text-sm text-gray-500 hidden lg:table-cell">{eq.subject || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 text-xs rounded-full ${eq.status === 'new' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'}`}>
                      {eq.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500 hidden md:table-cell">{format(new Date(eq.createdAt), 'MMM d, yyyy')}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => setSelected(eq)} className="p-1.5 text-gray-400 hover:text-gray-700"><Eye className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enquiry from {selected?.name}</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4 text-sm">
              <div><span className="font-medium text-gray-500">Email:</span> <span className="text-gray-900">{selected.email}</span></div>
              {selected.phone && <div><span className="font-medium text-gray-500">Phone:</span> <span className="text-gray-900">{selected.phone}</span></div>}
              {selected.subject && <div><span className="font-medium text-gray-500">Subject:</span> <span className="text-gray-900">{selected.subject}</span></div>}
              <div>
                <span className="font-medium text-gray-500 block mb-1">Message:</span>
                <p className="text-gray-900 whitespace-pre-wrap bg-gray-50 p-4 rounded-lg">{selected.message}</p>
              </div>
              <div className="text-xs text-gray-400">Received: {format(new Date(selected.createdAt), 'MMMM d, yyyy h:mm a')}</div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
