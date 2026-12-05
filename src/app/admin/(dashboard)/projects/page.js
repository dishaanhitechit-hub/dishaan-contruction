'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Plus, Pencil, Trash2, Eye, EyeOff, Loader2, Search, Star, FolderPlus, X } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { projectSchema } from '@/lib/validation'
import slugify from 'slugify'
import RichTextEditor from '@/components/admin/RichTextEditor'
import MediaPicker from '@/components/admin/MediaPicker'

export default function ProjectsAdmin() {
  const [projects, setProjects] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('')

  async function fetchProjects() {
    setLoading(true)
    const res = await fetch('/api/projects')
    setProjects(await res.json())
    setLoading(false)
  }

  async function fetchCategories() {
    const res = await fetch('/api/project-categories')
    setCategories(await res.json())
  }

  useEffect(() => { fetchProjects(); fetchCategories() }, [])

  async function handleDelete(id) {
    const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' })
    if (res.ok) { toast.success('Project deleted'); fetchProjects() }
    else toast.error('Failed to delete')
  }

  async function handleToggleStatus(project) {
    const newStatus = project.status === 'published' ? 'draft' : 'published'
    await fetch(`/api/projects/${project.id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    })
    toast.success(newStatus === 'published' ? 'Published' : 'Unpublished')
    fetchProjects()
  }

  async function handleToggleFeatured(project) {
    await fetch(`/api/projects/${project.id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ featured: !project.featured })
    })
    toast.success(project.featured ? 'Removed from featured' : 'Marked as featured')
    fetchProjects()
  }

  const filtered = projects.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase())
    const matchCategory = !filterCategory || p.categoryId === filterCategory
    return matchSearch && matchCategory
  })

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-800">Projects</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Manage your project portfolio</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setCategoryDialogOpen(true)} className="inline-flex items-center gap-2 px-3 py-1.5 text-[13px] font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors">
            <FolderPlus className="w-3.5 h-3.5" /> Categories
          </button>
          <button onClick={() => { setEditing(null); setDialogOpen(true) }} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Project
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
        <div className="relative max-w-xs flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input type="text" placeholder="Search projects..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} className="px-3 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 outline-none">
          <option value="">All categories</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      <div className="mb-3 flex items-center gap-4 text-[11px] text-slate-400">
        <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-500 fill-amber-500" /> = Featured on homepage</span>
        <span className="flex items-center gap-1"><Eye className="w-3 h-3 text-emerald-500" /> = Published</span>
      </div>

      <div className="bg-white border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-[13px] text-slate-400">No projects found</div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">Project</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Category</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Location</th>
                <th className="text-center text-[11px] font-medium text-slate-500 px-4 py-2.5">Featured</th>
                <th className="text-center text-[11px] font-medium text-slate-500 px-4 py-2.5">Status</th>
                <th className="text-right text-[11px] font-medium text-slate-500 px-4 py-2.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(project => (
                <tr key={project.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-2.5">
                    <span className="text-[13px] font-medium text-slate-800">{project.title}</span>
                  </td>
                  <td className="px-4 py-2.5 hidden md:table-cell">
                    <span className="text-[12px] text-slate-500">{project.category?.name || '—'}</span>
                  </td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{project.location || '—'}</td>
                  <td className="px-4 py-2.5 text-center">
                    <button
                      onClick={() => handleToggleFeatured(project)}
                      className="p-1 transition-colors"
                      title={project.featured ? 'Remove from featured' : 'Mark as featured'}
                    >
                      <Star className={`w-4 h-4 ${project.featured ? 'text-amber-500 fill-amber-500' : 'text-slate-300 hover:text-amber-400'}`} />
                    </button>
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <button
                      onClick={() => handleToggleStatus(project)}
                      className="transition-colors"
                      title={project.status === 'published' ? 'Unpublish' : 'Publish'}
                    >
                      <span className={`inline-flex px-1.5 py-0.5 text-[11px] font-medium rounded-sm cursor-pointer ${project.status === 'published' ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>
                        {project.status}
                      </span>
                    </button>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center justify-end gap-0.5">
                      <button onClick={() => { setEditing(project); setDialogOpen(true) }} className="p-1.5 text-slate-400 hover:text-blue-600 transition-colors">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <AlertDialog>
                        <AlertDialogTrigger className="p-1.5 text-slate-400 hover:text-red-600 transition-colors">
                          <Trash2 className="w-3.5 h-3.5" />
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Project</AlertDialogTitle>
                            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(project.id)} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction>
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
            <DialogTitle>{editing ? 'Edit Project' : 'Create Project'}</DialogTitle>
          </DialogHeader>
          <ProjectForm project={editing} categories={categories} onSuccess={() => { setDialogOpen(false); setEditing(null); fetchProjects() }} />
        </DialogContent>
      </Dialog>

      <Dialog open={categoryDialogOpen} onOpenChange={setCategoryDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Manage Categories</DialogTitle>
          </DialogHeader>
          <CategoryManager categories={categories} onUpdate={fetchCategories} />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function CategoryManager({ categories, onUpdate }) {
  const [newName, setNewName] = useState('')
  const [adding, setAdding] = useState(false)

  async function handleAdd(e) {
    e.preventDefault()
    if (!newName.trim()) return
    setAdding(true)
    const res = await fetch('/api/project-categories', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName.trim() })
    })
    if (res.ok) {
      toast.success('Category added')
      setNewName('')
      onUpdate()
    } else {
      const err = await res.json()
      toast.error(err.error || 'Failed')
    }
    setAdding(false)
  }

  async function handleDelete(id) {
    const res = await fetch(`/api/project-categories/${id}`, { method: 'DELETE' })
    if (res.ok) { toast.success('Category deleted'); onUpdate() }
    else toast.error('Failed to delete')
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleAdd} className="flex items-center gap-2">
        <input
          type="text"
          placeholder="New category name..."
          value={newName}
          onChange={e => setNewName(e.target.value)}
          className="flex-1 px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
        />
        <button type="submit" disabled={adding || !newName.trim()} className="px-3 py-2 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 disabled:opacity-50 transition-colors">
          {adding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Add'}
        </button>
      </form>

      <div className="border border-slate-200 rounded divide-y divide-slate-100">
        {categories.length === 0 ? (
          <p className="text-[13px] text-slate-400 text-center py-6">No categories yet</p>
        ) : categories.map(cat => (
          <div key={cat.id} className="flex items-center justify-between px-4 py-2.5">
            <div>
              <span className="text-[13px] font-medium text-slate-700">{cat.name}</span>
              <span className="text-[11px] text-slate-400 ml-2">{cat._count?.projects || 0} projects</span>
            </div>
            <AlertDialog>
              <AlertDialogTrigger className="p-1 text-slate-400 hover:text-red-600 transition-colors">
                <Trash2 className="w-3.5 h-3.5" />
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Category</AlertDialogTitle>
                  <AlertDialogDescription>Projects in this category will become uncategorized.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => handleDelete(cat.id)} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProjectForm({ project, categories = [], onSuccess }) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, setValue, watch } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: project || { status: 'draft', sortOrder: 0, featured: false, gallery: '[]', specs: '{}' }
  })

  async function onSubmit(data) {
    try {
      const url = project ? `/api/projects/${project.id}` : '/api/projects'
      const res = await fetch(url, { method: project ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) { const err = await res.json(); throw new Error(err.error || 'Failed') }
      toast.success(project ? 'Updated' : 'Created')
      onSuccess()
    } catch (err) { toast.error(err.message) }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Title</label>
          <input {...register('title')} onChange={e => { setValue('title', e.target.value); if (!project) setValue('slug', slugify(e.target.value, { lower: true, strict: true })) }} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
          {errors.title && <p className="text-[11px] text-red-500 mt-1">{errors.title.message}</p>}
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Slug</label>
          <input {...register('slug')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Excerpt</label>
        <textarea {...register('excerpt')} rows={3} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded resize-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Description</label>
        <RichTextEditor content={watch('description')} onChange={val => setValue('description', val)} placeholder="Describe this project..." />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Category</label>
          <select {...register('categoryId')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none">
            <option value="">No category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Location</label>
          <input {...register('location')} className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-slate-700 mb-1">Completion Date</label>
          <input {...register('completionDate')} placeholder="e.g. March 2024" className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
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
            <input {...register('featured')} type="checkbox" className="rounded-sm" />
            <span className="text-[13px] text-slate-700">Featured on homepage</span>
          </label>
        </div>
      </div>
      <div>
        <label className="block text-[13px] font-medium text-slate-700 mb-1">Cover Image</label>
        <MediaPicker value={watch('coverImage') || ''} onChange={val => setValue('coverImage', val)} label="Cover image" />
      </div>
      <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 px-4 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 disabled:opacity-50 transition-colors">
          {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          {project ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  )
}
