'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Plus, Pencil, Trash2, Eye, EyeOff, Loader2, FileText, Layers } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { useForm } from 'react-hook-form'
import slugify from 'slugify'
import Link from 'next/link'

export default function PagesAdmin() {
  const [pages, setPages] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)

  async function fetchPages() {
    setLoading(true)
    const res = await fetch('/api/pages')
    setPages(await res.json())
    setLoading(false)
  }

  useEffect(() => { fetchPages() }, [])

  async function handleDelete(id) {
    const res = await fetch(`/api/pages/${id}`, { method: 'DELETE' })
    if (res.ok) { toast.success('Page deleted'); fetchPages() }
    else toast.error('Failed to delete')
  }

  async function handleToggle(page) {
    const newStatus = page.status === 'published' ? 'draft' : 'published'
    await fetch(`/api/pages/${page.id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    })
    toast.success(newStatus === 'published' ? 'Published' : 'Unpublished')
    fetchPages()
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-800">Pages</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Manage website pages and their sections</p>
        </div>
        <button onClick={() => setDialogOpen(true)} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors self-start sm:self-auto">
          <Plus className="w-3.5 h-3.5" /> New Page
        </button>
      </div>

      <div className="bg-white border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>
        ) : pages.length === 0 ? (
          <div className="text-center py-20">
            <FileText className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="text-[13px] text-slate-400">No pages yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Page</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Slug</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Sections</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Status</th>
                <th className="text-right text-[11px] font-medium text-slate-500 px-4 py-2.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pages.map(page => (
                <tr key={page.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-2.5 text-[13px] font-medium text-slate-800">{page.title}</td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">/{page.slug}</td>
                  <td className="px-4 py-2.5">
                    <span className="inline-flex items-center gap-1 text-[13px] text-slate-500">
                      <Layers className="w-3.5 h-3.5" /> {page._count?.sections || 0}
                    </span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span className={`px-1.5 py-0.5 text-[11px] font-medium rounded-sm ${page.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{page.status}</span>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center justify-end gap-0.5">
                      <Link href={`/admin/pages/${page.id}`} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors" title="Edit sections">
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <button onClick={() => handleToggle(page)} className="p-1.5 text-slate-400 hover:text-slate-700 transition-colors">
                        {page.status === 'published' ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                      <AlertDialog>
                        <AlertDialogTrigger className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"><Trash2 className="w-3.5 h-3.5" /></AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader><AlertDialogTitle>Delete Page</AlertDialogTitle><AlertDialogDescription>This will delete the page and all its sections.</AlertDialogDescription></AlertDialogHeader>
                          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => handleDelete(page.id)} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction></AlertDialogFooter>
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
        <DialogContent className="max-w-2xl">
          <DialogHeader><DialogTitle>Create New Page</DialogTitle></DialogHeader>
          <NewPageForm onSuccess={() => { setDialogOpen(false); fetchPages() }} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function NewPageForm({ onSuccess }) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, setValue } = useForm({
    defaultValues: { status: 'draft' }
  })

  async function onSubmit(data) {
    try {
      const res = await fetch('/api/pages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Failed') }
      toast.success('Page created')
      onSuccess()
    } catch (err) { toast.error(err.message) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Page Title</label>
        <input {...register('title', { required: 'Title is required' })} onChange={e => { setValue('title', e.target.value); setValue('slug', slugify(e.target.value, { lower: true, strict: true })) }} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        {errors.title && <p className="text-[11px] text-red-500 mt-1">{errors.title.message}</p>}
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">URL Slug</label>
        <input {...register('slug', { required: 'Slug is required' })} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
      </div>
      <div className="flex justify-end pt-4 border-t border-slate-100">
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 px-4 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 disabled:opacity-50 transition-colors">
          {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          Create Page
        </button>
      </div>
    </form>
  )
}
