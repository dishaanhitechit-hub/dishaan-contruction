'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Plus, Pencil, Trash2, Loader2, Star } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { testimonialSchema } from '@/lib/validation'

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

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Testimonials</h1>
          <p className="text-sm text-gray-500 mt-1">Manage client testimonials and reviews</p>
        </div>
        <button onClick={() => { setEditing(null); setDialogOpen(true) }} className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800">
          <Plus className="w-4 h-4" /> Add Testimonial
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-gray-400" /></div>
        ) : testimonials.length === 0 ? (
          <div className="text-center py-20 text-sm text-gray-400">No testimonials yet</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {testimonials.map(t => (
              <div key={t.id} className="p-4 hover:bg-gray-50 flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-gray-900">{t.authorName}</span>
                    {t.authorTitle && <span className="text-xs text-gray-400">— {t.authorTitle}</span>}
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">&ldquo;{t.content}&rdquo;</p>
                  {t.client && <p className="text-xs text-gray-400 mt-1">{t.client.name}</p>}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => { setEditing(t); setDialogOpen(true) }} className="p-1.5 text-gray-400 hover:text-gray-700"><Pencil className="w-4 h-4" /></button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild><button className="p-1.5 text-gray-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button></AlertDialogTrigger>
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
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>{editing ? 'Edit Testimonial' : 'Add Testimonial'}</DialogTitle></DialogHeader>
          <TestimonialForm testimonial={editing} onSuccess={() => { setDialogOpen(false); setEditing(null); fetchTestimonials() }} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function TestimonialForm({ testimonial, onSuccess }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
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
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Author Name</label>
          <input {...register('authorName')} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg" />
          {errors.authorName && <p className="text-xs text-red-500 mt-1">{errors.authorName.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Author Title</label>
          <input {...register('authorTitle')} placeholder="e.g. CEO, Director" className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Testimonial</label>
        <textarea {...register('content')} rows={4} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg resize-none" />
        {errors.content && <p className="text-xs text-red-500 mt-1">{errors.content.message}</p>}
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Rating (1-5)</label>
          <input {...register('rating', { valueAsNumber: true })} type="number" min={1} max={5} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sort Order</label>
          <input {...register('sortOrder', { valueAsNumber: true })} type="number" className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg" />
        </div>
        <div className="flex items-end pb-2">
          <label className="flex items-center gap-2">
            <input {...register('featured')} type="checkbox" className="rounded" />
            <span className="text-sm text-gray-700">Featured</span>
          </label>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Author Photo URL</label>
        <input {...register('authorImage')} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg" />
      </div>
      <div className="flex justify-end pt-4 border-t">
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 px-6 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 disabled:opacity-50">
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {testimonial ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  )
}
