'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Plus, Pencil, Trash2, Loader2, Star, Eye, EyeOff } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { testimonialSchema } from '@/lib/validation'
import MediaPicker from '@/components/admin/MediaPicker'

export default function TestimonialsAdmin() {
  const [testimonials, setTestimonials] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  async function fetchTestimonials() {
    setLoading(true)
    const res = await fetch('/api/testimonials')
    setTestimonials(await res.json())
    setLoading(false)
  }

  useEffect(() => { fetchTestimonials() }, [])

  async function handleDelete(id) {
    const res = await fetch(`/api/testimonials/${id}`, { method: 'DELETE' })
    if (res.ok) { toast.success('Deleted'); fetchTestimonials() }
    else toast.error('Failed to delete')
  }

  async function handleToggleStatus(t) {
    const newStatus = t.status === 'published' ? 'draft' : 'published'
    await fetch(`/api/testimonials/${t.id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    })
    toast.success(newStatus === 'published' ? 'Published' : 'Unpublished')
    fetchTestimonials()
  }

  async function handleToggleFeatured(t) {
    await fetch(`/api/testimonials/${t.id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ featured: !t.featured })
    })
    toast.success(t.featured ? 'Removed from featured' : 'Marked as featured')
    fetchTestimonials()
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-800">Testimonials</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Manage client testimonials and reviews</p>
        </div>
        <button onClick={() => { setEditing(null); setDialogOpen(true) }} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors self-start sm:self-auto">
          <Plus className="w-4 h-4" /> Add Testimonial
        </button>
      </div>

      <div className="bg-white border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>
        ) : testimonials.length === 0 ? (
          <div className="text-center py-20 text-[13px] text-slate-400">No testimonials yet</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {testimonials.map(t => (
              <div key={t.id} className="p-4 hover:bg-slate-50/50 transition-colors flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[13px] font-medium text-slate-800">{t.author}</span>
                    {t.role && <span className="text-[11px] text-slate-400">— {t.role}</span>}
                    {t.company && <span className="text-[11px] text-slate-400">({t.company})</span>}
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-[13px] text-slate-600 line-clamp-2">&ldquo;{t.content}&rdquo;</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => handleToggleFeatured(t)} className="p-1 transition-colors" title={t.featured ? 'Remove from featured' : 'Mark as featured'}>
                    <Star className={`w-4 h-4 ${t.featured ? 'text-amber-500 fill-amber-500' : 'text-slate-300 hover:text-amber-400'}`} />
                  </button>
                  <button onClick={() => handleToggleStatus(t)} className="transition-colors" title={t.status === 'published' ? 'Unpublish' : 'Publish'}>
                    <span className={`inline-flex px-1.5 py-0.5 text-[11px] font-medium rounded-sm cursor-pointer ${t.status === 'published' ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>
                      {t.status}
                    </span>
                  </button>
                  <button onClick={() => { setEditing(t); setDialogOpen(true) }} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"><Pencil className="w-4 h-4" /></button>
                  <AlertDialog>
                    <AlertDialogTrigger className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader><AlertDialogTitle>Delete Testimonial</AlertDialogTitle><AlertDialogDescription>This action cannot be undone.</AlertDialogDescription></AlertDialogHeader>
                      <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => handleDelete(t.id)} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction></AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editing ? 'Edit Testimonial' : 'Add Testimonial'}</DialogTitle></DialogHeader>
          <TestimonialForm testimonial={editing} onSuccess={() => { setDialogOpen(false); setEditing(null); fetchTestimonials() }} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function TestimonialForm({ testimonial, onSuccess }) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch, setValue } = useForm({
    resolver: zodResolver(testimonialSchema),
    defaultValues: testimonial || { rating: 5, featured: false, sortOrder: 0 }
  })

  async function onSubmit(data) {
    try {
      const url = testimonial ? `/api/testimonials/${testimonial.id}` : '/api/testimonials'
      const res = await fetch(url, { method: testimonial ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Failed') }
      toast.success(testimonial ? 'Updated' : 'Created')
      onSuccess()
    } catch (err) { toast.error(err.message) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Author</label>
          <input {...register('author')} placeholder="e.g. Plant Manager" className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
          {errors.author && <p className="text-[11px] text-red-500 mt-1">{errors.author.message}</p>}
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Role / Title</label>
          <input {...register('role')} placeholder="e.g. CEO, Director" className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Company</label>
          <input {...register('company')} placeholder="Company name" className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Testimonial</label>
        <textarea {...register('content')} rows={5} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none" />
        {errors.content && <p className="text-[11px] text-red-500 mt-1">{errors.content.message}</p>}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Rating (1-5)</label>
          <input {...register('rating', { valueAsNumber: true })} type="number" min={1} max={5} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Status</label>
          <select {...register('status')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none">
            <option value="draft">Draft</option><option value="published">Published</option>
          </select>
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Sort Order</label>
          <input {...register('sortOrder', { valueAsNumber: true })} type="number" className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div className="flex items-end pb-2">
          <label className="flex items-center gap-2">
            <input {...register('featured')} type="checkbox" className="rounded" />
            <span className="text-[13px] text-slate-700">Featured</span>
          </label>
        </div>
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Author Photo</label>
        <MediaPicker value={watch('avatar') || ''} onChange={val => setValue('avatar', val)} label="Photo" />
      </div>
      <div className="flex justify-end pt-4 border-t border-slate-100">
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 px-4 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50">
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {testimonial ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  )
}
