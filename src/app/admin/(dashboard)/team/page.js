'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Plus, Pencil, Trash2, Loader2, Search } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { teamMemberSchema } from '@/lib/validation'

export default function TeamAdmin() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  async function fetchTeam() {
    setLoading(true)
    const res = await fetch('/api/team')
    setMembers(await res.json())
    setLoading(false)
  }

  useEffect(() => { fetchTeam() }, [])

  async function handleDelete(id) {
    const res = await fetch(`/api/team/${id}`, { method: 'DELETE' })
    if (res.ok) { toast.success('Deleted'); fetchTeam() }
    else toast.error('Failed to delete')
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-800">Team Members</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Manage your leadership and team</p>
        </div>
        <button onClick={() => { setEditing(null); setDialogOpen(true) }} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" /> Add Member
        </button>
      </div>

      <div className="bg-white border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>
        ) : members.length === 0 ? (
          <div className="text-center py-20 text-[13px] text-slate-400">No team members yet</div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Name</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Position</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden lg:table-cell">Department</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Order</th>
                <th className="text-right text-[11px] font-medium text-slate-500 px-4 py-2.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {members.map(m => (
                <tr key={m.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-3">
                      {m.photo ? <img src={m.photo} alt="" className="w-8 h-8 rounded-full object-cover" /> : <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium text-slate-500">{m.name?.charAt(0)}</div>}
                      <span className="text-[13px] font-medium text-slate-800">{m.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{m.position}</td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden lg:table-cell">{m.department || '—'}</td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500">{m.sortOrder}</td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => { setEditing(m); setDialogOpen(true) }} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"><Pencil className="w-4 h-4" /></button>
                      <AlertDialog>
                        <AlertDialogTrigger className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader><AlertDialogTitle>Delete Member</AlertDialogTitle><AlertDialogDescription>This action cannot be undone.</AlertDialogDescription></AlertDialogHeader>
                          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => handleDelete(m.id)} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction></AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>{editing ? 'Edit Member' : 'Add Member'}</DialogTitle></DialogHeader>
          <TeamForm member={editing} onSuccess={() => { setDialogOpen(false); setEditing(null); fetchTeam() }} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function TeamForm({ member, onSuccess }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(teamMemberSchema),
    defaultValues: member || { sortOrder: 0 }
  })

  async function onSubmit(data) {
    try {
      const url = member ? `/api/team/${member.id}` : '/api/team'
      const res = await fetch(url, { method: member ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Failed') }
      toast.success(member ? 'Updated' : 'Created')
      onSuccess()
    } catch (err) { toast.error(err.message) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Name</label>
          <input {...register('name')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
          {errors.name && <p className="text-[11px] text-red-500 mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Position</label>
          <input {...register('position')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
          {errors.position && <p className="text-[11px] text-red-500 mt-1">{errors.position.message}</p>}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Department</label>
          <input {...register('department')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Photo URL</label>
          <input {...register('photo')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Bio</label>
        <textarea {...register('bio')} rows={3} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Email</label>
          <input {...register('email')} type="email" className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">LinkedIn</label>
          <input {...register('linkedin')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Sort Order</label>
        <input {...register('sortOrder', { valueAsNumber: true })} type="number" className="w-20 px-2 py-1 text-[13px] border border-slate-200 rounded focus:border-blue-500 outline-none" />
      </div>
      <div className="flex justify-end pt-4 border-t border-slate-100">
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 px-4 py-1.5 text-[13px] font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-50">
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {member ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  )
}
