'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Plus, Pencil, Trash2, Eye, EyeOff, Loader2, Search } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { serviceSchema } from '@/lib/validation'
import slugify from 'slugify'
import RichTextEditor from '@/components/admin/RichTextEditor'
import MediaPicker from '@/components/admin/MediaPicker'

export default function ServicesAdmin() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [search, setSearch] = useState('')

  async function fetchServices() {
    setLoading(true)
    const res = await fetch('/api/services')
    const data = await res.json()
    setServices(data)
    setLoading(false)
  }

  useEffect(() => { fetchServices() }, [])

  async function handleDelete(id) {
    const res = await fetch(`/api/services/${id}`, { method: 'DELETE' })
    if (res.ok) {
      toast.success('Service deleted')
      fetchServices()
    } else {
      toast.error('Failed to delete service')
    }
  }

  async function handleToggleStatus(service) {
    const newStatus = service.status === 'published' ? 'draft' : 'published'
    const res = await fetch(`/api/services/${service.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    })
    if (res.ok) {
      toast.success(newStatus === 'published' ? 'Service published' : 'Service unpublished')
      fetchServices()
    }
  }

  function openEdit(service) {
    setEditing(service)
    setDialogOpen(true)
  }

  function openNew() {
    setEditing(null)
    setDialogOpen(true)
  }

  const filtered = services.filter(s =>
    s.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-800">Services</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Manage your company services</p>
        </div>
        <button
          onClick={openNew}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" /> Add Service
        </button>
      </div>

      <div className="relative mb-4 max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
        <input
          type="text"
          placeholder="Search services..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
        />
      </div>

      <div className="bg-white border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-5 h-5 animate-spin text-slate-400" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-[13px] text-slate-400">
            {search ? 'No services match your search' : 'No services yet. Create your first service.'}
          </div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Title</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Slug</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Status</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Order</th>
                <th className="text-right text-[11px] font-medium text-slate-500 px-4 py-2.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(service => (
                <tr key={service.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-2.5">
                    <div className="text-[13px] font-medium text-slate-800">{service.title}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 md:hidden">{service.slug}</div>
                  </td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{service.slug}</td>
                  <td className="px-4 py-2.5">
                    <span className={`inline-flex px-1.5 py-0.5 text-[11px] font-medium rounded-sm ${
                      service.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {service.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{service.sortOrder}</td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center justify-end gap-0.5">
                      <button onClick={() => handleToggleStatus(service)} className="p-1.5 text-slate-400 hover:text-slate-700 transition-colors" title={service.status === 'published' ? 'Unpublish' : 'Publish'}>
                        {service.status === 'published' ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                      <button onClick={() => openEdit(service)} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <AlertDialog>
                        <AlertDialogTrigger className="p-1.5 text-slate-400 hover:text-red-600 transition-colors">
                          <Trash2 className="w-3.5 h-3.5" />
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Service</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete &quot;{service.title}&quot;? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(service.id)} className="bg-red-600 hover:bg-red-700">
                              Delete
                            </AlertDialogAction>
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

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit Service' : 'Create Service'}</DialogTitle>
          </DialogHeader>
          <ServiceForm
            service={editing}
            onSuccess={() => {
              setDialogOpen(false)
              setEditing(null)
              fetchServices()
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function ServiceForm({ service, onSuccess }) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, setValue, watch } = useForm({
    resolver: zodResolver(serviceSchema),
    defaultValues: service || { status: 'draft', sortOrder: 0, highlights: '[]', gallery: '[]' }
  })

  const title = watch('title')

  function handleTitleChange(e) {
    const val = e.target.value
    setValue('title', val)
    if (!service) {
      setValue('slug', slugify(val, { lower: true, strict: true }))
    }
  }

  async function onSubmit(data) {
    try {
      const url = service ? `/api/services/${service.id}` : '/api/services'
      const method = service ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to save')
      }

      toast.success(service ? 'Service updated' : 'Service created')
      onSuccess()
    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Title</label>
          <input {...register('title')} onChange={handleTitleChange} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
          {errors.title && <p className="text-[11px] text-red-500 mt-1">{errors.title.message}</p>}
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Slug</label>
          <input {...register('slug')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
          {errors.slug && <p className="text-[11px] text-red-500 mt-1">{errors.slug.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Excerpt</label>
        <textarea {...register('excerpt')} rows={3} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded resize-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
      </div>

      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Description</label>
        <RichTextEditor content={watch('description')} onChange={val => setValue('description', val)} placeholder="Describe this service..." />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Icon</label>
          <input {...register('icon')} placeholder="e.g. Building2" className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Status</label>
          <select {...register('status')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="unpublished">Unpublished</option>
          </select>
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Sort Order</label>
          <input {...register('sortOrder')} type="number" className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
      </div>

      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Cover Image</label>
        <MediaPicker value={watch('coverImage') || ''} onChange={val => setValue('coverImage', val)} label="Cover image" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Meta Title</label>
          <input {...register('metaTitle')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Meta Description</label>
          <textarea {...register('metaDesc')} rows={3} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded resize-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 px-4 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 disabled:opacity-50 transition-colors"
        >
          {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          {service ? 'Update Service' : 'Create Service'}
        </button>
      </div>
    </form>
  )
}
