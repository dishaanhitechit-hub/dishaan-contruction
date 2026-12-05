'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Plus, Pencil, Trash2, Eye, EyeOff, Loader2, Search, Users, FileText } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { jobPositionSchema } from '@/lib/validation'
import slugify from 'slugify'
import { format } from 'date-fns'
import RichTextEditor from '@/components/admin/RichTextEditor'

export default function CareersAdmin() {
  const [tab, setTab] = useState('positions')
  const [positions, setPositions] = useState([])
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [selectedApp, setSelectedApp] = useState(null)

  async function fetchData() {
    setLoading(true)
    const [posRes, appRes] = await Promise.all([
      fetch('/api/positions'),
      fetch('/api/careers')
    ])
    setPositions(await posRes.json())
    setApplications(await appRes.json())
    setLoading(false)
  }

  useEffect(() => { fetchData() }, [])

  async function handleDeletePosition(id) {
    const res = await fetch(`/api/positions/${id}`, { method: 'DELETE' })
    if (res.ok) { toast.success('Deleted'); fetchData() }
    else toast.error('Failed to delete')
  }

  async function handleToggle(pos) {
    const newStatus = pos.status === 'published' ? 'draft' : 'published'
    await fetch(`/api/positions/${pos.id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    })
    toast.success(newStatus === 'published' ? 'Published' : 'Unpublished')
    fetchData()
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-800">Careers</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Manage job positions and applications</p>
        </div>
        {tab === 'positions' && (
          <button onClick={() => { setEditing(null); setDialogOpen(true) }} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors self-start sm:self-auto">
            <Plus className="w-4 h-4" /> New Position
          </button>
        )}
      </div>

      <div className="flex gap-1 mb-4 border-b border-gray-200">
        <button onClick={() => setTab('positions')} className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${tab === 'positions' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
          <span className="flex items-center gap-2"><Users className="w-4 h-4" /> Positions ({positions.length})</span>
        </button>
        <button onClick={() => setTab('applications')} className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${tab === 'applications' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
          <span className="flex items-center gap-2"><FileText className="w-4 h-4" /> Applications ({applications.length})</span>
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>
      ) : tab === 'positions' ? (
        <div className="bg-white border border-slate-200/80 overflow-hidden">
          {positions.length === 0 ? (
            <div className="text-center py-20 text-[13px] text-slate-400">No positions yet</div>
          ) : (
            <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Position</th>
                  <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Type</th>
                  <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Location</th>
                  <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Status</th>
                  <th className="text-right text-[11px] font-medium text-slate-500 px-4 py-2.5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {positions.map(pos => (
                  <tr key={pos.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-2.5">
                      <div className="text-[13px] font-medium text-slate-800">{pos.title}</div>
                      <div className="text-[11px] text-slate-400">{pos.department || ''}</div>
                    </td>
                    <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{pos.type || '—'}</td>
                    <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{pos.location || '—'}</td>
                    <td className="px-4 py-2.5">
                      <span className={`px-1.5 py-0.5 text-[11px] font-medium rounded-sm ${pos.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{pos.status}</span>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => handleToggle(pos)} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors">
                          {pos.status === 'published' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                        <button onClick={() => { setEditing(pos); setDialogOpen(true) }} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"><Pencil className="w-4 h-4" /></button>
                        <AlertDialog>
                          <AlertDialogTrigger className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader><AlertDialogTitle>Delete Position</AlertDialogTitle><AlertDialogDescription>This action cannot be undone.</AlertDialogDescription></AlertDialogHeader>
                            <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => handleDeletePosition(pos.id)} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction></AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 overflow-hidden">
          {applications.length === 0 ? (
            <div className="text-center py-20 text-[13px] text-slate-400">No applications yet</div>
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

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editing ? 'Edit Position' : 'New Position'}</DialogTitle></DialogHeader>
          <PositionForm position={editing} onSuccess={() => { setDialogOpen(false); setEditing(null); fetchData() }} />
        </DialogContent>
      </Dialog>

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

function PositionForm({ position, onSuccess }) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, setValue, watch } = useForm({
    resolver: zodResolver(jobPositionSchema),
    defaultValues: position || { status: 'draft', type: 'full_time' }
  })

  async function onSubmit(data) {
    try {
      const url = position ? `/api/positions/${position.id}` : '/api/positions'
      const res = await fetch(url, { method: position ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Failed') }
      toast.success(position ? 'Updated' : 'Created')
      onSuccess()
    } catch (err) { toast.error(err.message) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Title</label>
          <input {...register('title')} onChange={e => { setValue('title', e.target.value); if (!position) setValue('slug', slugify(e.target.value, { lower: true, strict: true })) }} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
          {errors.title && <p className="text-[11px] text-red-500 mt-1">{errors.title.message}</p>}
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Slug</label>
          <input {...register('slug')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Department</label>
          <input {...register('department')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Location</label>
          <input {...register('location')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Type</label>
          <select {...register('type')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none">
            <option value="full_time">Full Time</option><option value="part_time">Part Time</option><option value="contract">Contract</option><option value="internship">Internship</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Description</label>
        <RichTextEditor content={watch('description')} onChange={val => setValue('description', val)} placeholder="Describe the role..." />
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Requirements</label>
        <RichTextEditor content={watch('requirements')} onChange={val => setValue('requirements', val)} placeholder="List requirements..." />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Salary Range</label>
          <input {...register('salaryRange')} placeholder="e.g. ₹8L - ₹15L" className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Status</label>
          <select {...register('status')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none">
            <option value="draft">Draft</option><option value="published">Published</option><option value="closed">Closed</option>
          </select>
        </div>
      </div>
      <div className="flex justify-end pt-4 border-t border-slate-100">
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 px-4 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50">
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {position ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  )
}
