'use client'

import { useState, useEffect, useRef } from 'react'
import { toast } from 'sonner'
import { Upload, Loader2, Trash2, Image, Film, Copy, Search, Grid3X3, List } from 'lucide-react'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { format } from 'date-fns'

export default function MediaAdmin() {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [search, setSearch] = useState('')
  const [view, setView] = useState('grid')
  const [selected, setSelected] = useState(null)
  const fileRef = useRef(null)

  async function fetchMedia() {
    setLoading(true)
    const res = await fetch('/api/media')
    setAssets(await res.json())
    setLoading(false)
  }

  useEffect(() => { fetchMedia() }, [])

  async function handleUpload(e) {
    const files = Array.from(e.target.files)
    if (!files.length) return
    setUploading(true)

    for (const file of files) {
      const formData = new FormData()
      formData.append('file', file)

      try {
        const res = await fetch('/api/media', { method: 'POST', body: formData })
        if (!res.ok) {
          const err = await res.json()
          throw new Error(err.error || 'Upload failed')
        }
        toast.success(`Uploaded ${file.name}`)
      } catch (err) {
        toast.error(`${file.name}: ${err.message}`)
      }
    }

    setUploading(false)
    fileRef.current.value = ''
    fetchMedia()
  }

  async function handleDelete(id) {
    const res = await fetch(`/api/media/${id}`, { method: 'DELETE' })
    if (res.ok) {
      toast.success('Deleted')
      setSelected(null)
      fetchMedia()
    } else {
      toast.error('Failed to delete')
    }
  }

  function copyUrl(url) {
    navigator.clipboard.writeText(url)
    toast.success('URL copied')
  }

  const filtered = assets.filter(a =>
    a.filename.toLowerCase().includes(search.toLowerCase()) ||
    (a.altText || '').toLowerCase().includes(search.toLowerCase())
  )

  function formatSize(bytes) {
    if (!bytes) return '—'
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / 1048576).toFixed(1) + ' MB'
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-800">Media Library</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">{assets.length} files</p>
        </div>
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <input ref={fileRef} type="file" multiple accept="image/*,video/*" onChange={handleUpload} className="hidden" id="upload" />
          <label htmlFor="upload" className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 cursor-pointer transition-colors">
            {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
            Upload Files
          </label>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input type="text" placeholder="Search files..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
        </div>
        <div className="flex border border-slate-200 overflow-hidden">
          <button onClick={() => setView('grid')} className={`p-1.5 ${view === 'grid' ? 'bg-slate-100 text-slate-700' : 'text-slate-400 hover:text-slate-600'}`}><Grid3X3 className="w-3.5 h-3.5" /></button>
          <button onClick={() => setView('list')} className={`p-1.5 ${view === 'list' ? 'bg-slate-100 text-slate-700' : 'text-slate-400 hover:text-slate-600'}`}><List className="w-3.5 h-3.5" /></button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white border border-slate-200/80">
          <Image className="w-8 h-8 mx-auto mb-2 text-slate-300" />
          <p className="text-[13px] text-slate-400">{search ? 'No files match your search' : 'No media uploaded yet'}</p>
        </div>
      ) : view === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {filtered.map(asset => (
            <div key={asset.id} onClick={() => setSelected(asset)} className={`group cursor-pointer bg-white border overflow-hidden hover:border-slate-300 transition-colors ${selected?.id === asset.id ? 'ring-2 ring-blue-500 border-blue-500' : 'border-slate-200/80'}`}>
              <div className="aspect-square bg-slate-50 relative overflow-hidden">
                {asset.mimeType?.startsWith('video/') ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <Film className="w-6 h-6 text-slate-400" />
                  </div>
                ) : (
                  <img src={asset.url} alt={asset.altText || asset.filename} className="w-full h-full object-cover" />
                )}
              </div>
              <div className="p-2">
                <p className="text-[12px] text-slate-700 truncate">{asset.filename}</p>
                <p className="text-[10px] text-slate-400">{formatSize(asset.size)}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 overflow-hidden">
          <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5">File</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Type</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden md:table-cell">Size</th>
                <th className="text-left text-[11px] font-medium text-slate-500 px-4 py-2.5 hidden lg:table-cell">Date</th>
                <th className="text-right text-[11px] font-medium text-slate-500 px-4 py-2.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(asset => (
                <tr key={asset.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-slate-50 overflow-hidden shrink-0">
                        {asset.mimeType?.startsWith('video/') ? (
                          <div className="w-full h-full flex items-center justify-center"><Film className="w-4 h-4 text-slate-400" /></div>
                        ) : (
                          <img src={asset.url} alt="" className="w-full h-full object-cover" />
                        )}
                      </div>
                      <span className="text-[13px] text-slate-800 truncate">{asset.filename}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{asset.mimeType}</td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden md:table-cell">{formatSize(asset.size)}</td>
                  <td className="px-4 py-2.5 text-[13px] text-slate-500 hidden lg:table-cell">{format(new Date(asset.createdAt), 'MMM d, yyyy')}</td>
                  <td className="px-4 py-2.5 text-right">
                    <div className="flex items-center justify-end gap-0.5">
                      <button onClick={() => copyUrl(asset.url)} className="p-1.5 text-slate-400 hover:text-slate-700 transition-colors"><Copy className="w-3.5 h-3.5" /></button>
                      <AlertDialog>
                        <AlertDialogTrigger className="p-1.5 text-slate-400 hover:text-red-600 transition-colors">
                          <Trash2 className="w-3.5 h-3.5" />
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete File</AlertDialogTitle>
                            <AlertDialogDescription>This will permanently delete {asset.filename}.</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(asset.id)} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction>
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
        </div>
      )}

      {selected && view === 'grid' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setSelected(null)}>
          <div className="bg-white max-w-lg w-full mx-4 overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="aspect-video bg-slate-50 relative">
              {selected.mimeType?.startsWith('video/') ? (
                <video src={selected.url} controls className="w-full h-full object-contain" />
              ) : (
                <img src={selected.url} alt={selected.altText || ''} className="w-full h-full object-contain" />
              )}
            </div>
            <div className="p-4 space-y-2">
              <p className="text-[13px] font-medium text-slate-800">{selected.filename}</p>
              <p className="text-[12px] text-slate-500">{selected.mimeType} &middot; {formatSize(selected.size)}</p>
              <div className="flex items-center gap-2 pt-2">
                <button onClick={() => copyUrl(selected.url)} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium border border-slate-200 hover:border-slate-300 transition-colors">
                  <Copy className="w-3 h-3" /> Copy URL
                </button>
                <AlertDialog>
                  <AlertDialogTrigger className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-red-600 border border-red-200 hover:bg-red-50 transition-colors">
                    <Trash2 className="w-3 h-3" /> Delete
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete File</AlertDialogTitle>
                      <AlertDialogDescription>This will permanently delete {selected.filename}.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDelete(selected.id)} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
