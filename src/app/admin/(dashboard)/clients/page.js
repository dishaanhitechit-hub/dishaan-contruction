'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Plus, Pencil, Trash2, Eye, EyeOff, Loader2, Search, Star } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { clientSchema } from '@/lib/validation'
import MediaPicker from '@/components/admin/MediaPicker'

export default function ClientsAdmin() {
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [search, setSearch] = useState('')

  async function fetchClients() {
    setLoading(true)
    const res = await fetch('/api/clients')
    setClients(await res.json())
    setLoading(false)
  }

  useEffect(() => { fetchClients() }, [])

  async function handleDelete(id) {
    const res = await fetch(`/api/clients/${id}`, { method: 'DELETE' })
    if (res.ok) { toast.success('Client deleted'); fetchClients() }
    else toast.error('Failed to delete')
  }

  async function handleToggleFeatured(client) {
    await fetch(`/api/clients/${client.id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ featured: !client.featured })
    })
    toast.success(client.featured ? 'Removed from featured' : 'Marked as featured')
    fetchClients()
  }

  const filtered = clients.filter(c => c.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-800">Clients</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Manage client logos and information</p>
        </div>
        <button onClick={() => { setEditing(null); setDialogOpen(true) }} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors self-start sm:self-auto">
          <Plus className="w-4 h-4" /> Add Client
        </button>
      </div>

      <div className="relative mb-4 max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
        <input type="text" placeholder="Search clients..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
      </div>

      <div className="mb-3 text-[11px] text-slate-400 flex items-center gap-1">
        <Star className="w-3 h-3 text-amber-500 fill-amber-500" /> = Featured on homepage (click to toggle)
      </div>

      <div className="bg-white border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-[13px] text-slate-400">No clients found</div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Client</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Industry</th>
                <th className="text-center text-[11px] font-medium text-slate-500 px-4 py-2.5">Featured</th>
                <th className="text-right text-[11px] font-medium text-slate-500 px-4 py-2.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(client => (
                <tr key={client.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-3">
                      {client.logo && <img src={client.logo} alt="" className="w-8 h-8 object-contain" />}
                      <span className="text-[13px] font-medium text-slate-800">{client.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{client.industry || '—'}</td>
                  <td className="px-4 py-2.5">
                    <button
                      onClick={() => handleToggleFeatured(client)}
                      className="p-1 transition-colors"
                      title={client.featured ? 'Remove from featured' : 'Mark as featured'}
                    >
                      <Star className={`w-4 h-4 ${client.featured ? 'text-amber-500 fill-amber-500' : 'text-slate-300 hover:text-amber-400'}`} />
                    </button>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => { setEditing(client); setDialogOpen(true) }} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"><Pencil className="w-4 h-4" /></button>
                      <AlertDialog>
                        <AlertDialogTrigger className="p-1.5 text-slate-400 hover:text-red-600 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Client</AlertDialogTitle>
                            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(client.id)} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction>
                          </AlertDialogFooter>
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

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit Client' : 'Add Client'}</DialogTitle>
          </DialogHeader>
          <ClientForm client={editing} onSuccess={() => { setDialogOpen(false); setEditing(null); fetchClients() }} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function ClientForm({ client, onSuccess }) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch, setValue } = useForm({
    resolver: zodResolver(clientSchema),
    defaultValues: client || { featured: false, sortOrder: 0 }
  })

  async function onSubmit(data) {
    try {
      const url = client ? `/api/clients/${client.id}` : '/api/clients'
      const res = await fetch(url, { method: client ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Failed') }
      toast.success(client ? 'Updated' : 'Created')
      onSuccess()
    } catch (err) { toast.error(err.message) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Company Name</label>
        <input {...register('name')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        {errors.name && <p className="text-[11px] text-red-500 mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Logo</label>
        <MediaPicker value={watch('logo') || ''} onChange={val => setValue('logo', val)} label="Logo" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Industry</label>
          <input {...register('industry')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Website</label>
          <input {...register('website')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Description</label>
        <textarea {...register('description')} rows={5} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none" />
      </div>
      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2">
          <input {...register('featured')} type="checkbox" className="rounded" />
          <span className="text-[13px] text-slate-700">Featured</span>
        </label>
        <div className="flex items-center gap-2">
          <label className="text-[13px] text-slate-700">Sort Order</label>
          <input {...register('sortOrder', { valueAsNumber: true })} type="number" className="w-20 px-2 py-1 text-[13px] border border-slate-200 rounded focus:border-blue-500 outline-none" />
        </div>
      </div>
      <div className="flex justify-end pt-4 border-t border-slate-100">
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 px-4 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50">
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {client ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  )
}
