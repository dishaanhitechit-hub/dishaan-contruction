'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Plus, Pencil, Trash2, Eye, EyeOff, Loader2, Search } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { articleSchema } from '@/lib/validation'
import slugify from 'slugify'
import { format } from 'date-fns'
import RichTextEditor from '@/components/admin/RichTextEditor'
import MediaPicker from '@/components/admin/MediaPicker'

export default function NewsAdmin() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [search, setSearch] = useState('')

  async function fetchArticles() {
    setLoading(true)
    const res = await fetch('/api/articles')
    setArticles(await res.json())
    setLoading(false)
  }

  useEffect(() => { fetchArticles() }, [])

  async function handleDelete(id) {
    const res = await fetch(`/api/articles/${id}`, { method: 'DELETE' })
    if (res.ok) { toast.success('Deleted'); fetchArticles() }
    else toast.error('Failed to delete')
  }

  async function handleToggle(article) {
    const newStatus = article.status === 'published' ? 'draft' : 'published'
    await fetch(`/api/articles/${article.id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    })
    toast.success(newStatus === 'published' ? 'Published' : 'Unpublished')
    fetchArticles()
  }

  const filtered = articles.filter(a => a.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-800">News & Articles</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Manage company news and blog posts</p>
        </div>
        <button onClick={() => { setEditing(null); setDialogOpen(true) }} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors self-start sm:self-auto">
          <Plus className="w-4 h-4" /> New Article
        </button>
      </div>

      <div className="relative mb-4 max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
        <input type="text" placeholder="Search articles..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
      </div>

      <div className="bg-white border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-[13px] text-slate-400">No articles found</div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Title</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Category</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Status</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden lg:table-cell">Date</th>
                <th className="text-right text-[11px] font-medium text-slate-500 px-4 py-2.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(article => (
                <tr key={article.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-2.5 text-[13px] font-medium text-slate-800">{article.title}</td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{article.category || '—'}</td>
                  <td className="px-4 py-2.5">
                    <span className={`px-1.5 py-0.5 text-[11px] font-medium rounded-sm ${article.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                      {article.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden lg:table-cell">{article.publishedAt ? format(new Date(article.publishedAt), 'MMM d, yyyy') : '—'}</td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => handleToggle(article)} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors">
                        {article.status === 'published' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button onClick={() => { setEditing(article); setDialogOpen(true) }} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors"><Pencil className="w-4 h-4" /></button>
                      <AlertDialog>
                        <AlertDialogTrigger className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader><AlertDialogTitle>Delete Article</AlertDialogTitle><AlertDialogDescription>This action cannot be undone.</AlertDialogDescription></AlertDialogHeader>
                          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => handleDelete(article.id)} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction></AlertDialogFooter>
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
          <DialogHeader><DialogTitle>{editing ? 'Edit Article' : 'New Article'}</DialogTitle></DialogHeader>
          <ArticleForm article={editing} onSuccess={() => { setDialogOpen(false); setEditing(null); fetchArticles() }} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function ArticleForm({ article, onSuccess }) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, setValue, watch } = useForm({
    resolver: zodResolver(articleSchema),
    defaultValues: article || { status: 'draft' }
  })

  async function onSubmit(data) {
    try {
      const url = article ? `/api/articles/${article.id}` : '/api/articles'
      const res = await fetch(url, { method: article ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Failed') }
      toast.success(article ? 'Updated' : 'Created')
      onSuccess()
    } catch (err) { toast.error(err.message) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Title</label>
          <input {...register('title')} onChange={e => { setValue('title', e.target.value); if (!article) setValue('slug', slugify(e.target.value, { lower: true, strict: true })) }} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
          {errors.title && <p className="text-[11px] text-red-500 mt-1">{errors.title.message}</p>}
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Slug</label>
          <input {...register('slug')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Excerpt</label>
        <textarea {...register('excerpt')} rows={3} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none" />
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Content</label>
        <RichTextEditor content={watch('content')} onChange={val => setValue('content', val)} placeholder="Write article content..." />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Category</label>
          <input {...register('category')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Author</label>
          <input {...register('author')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Status</label>
          <select {...register('status')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none">
            <option value="draft">Draft</option><option value="published">Published</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Cover Image</label>
        <MediaPicker value={watch('coverImage') || ''} onChange={val => setValue('coverImage', val)} label="Cover image" />
      </div>
      <div className="flex justify-end pt-4 border-t border-slate-100">
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 px-4 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50">
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {article ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  )
}
