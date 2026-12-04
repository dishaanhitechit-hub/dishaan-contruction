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
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Media Library</h1>
          <p className="text-sm text-gray-500 mt-1">{assets.length} files</p>
        </div>
        <div className="flex items-center gap-3">
          <input ref={fileRef} type="file" multiple accept="image/*,video/*" onChange={handleUpload} className="hidden" id="upload" />
          <label htmlFor="upload" className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 cursor-pointer">
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            Upload Files
          </label>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search files..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg" />
        </div>
        <div className="flex border border-gray-200 rounded-lg overflow-hidden">
          <button onClick={() => setView('grid')} className={`p-2 ${view === 'grid' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}><Grid3X3 className="w-4 h-4" /></button>
          <button onClick={() => setView('list')} className={`p-2 ${view === 'list' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}><List className="w-4 h-4" /></button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-gray-400" /></div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-lg border border-gray-200">
          <Image className="w-10 h-10 mx-auto mb-3 text-gray-300" />
          <p className="text-sm text-gray-400">{search ? 'No files match your search' : 'No media uploaded yet'}</p>
        </div>
      ) : view === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map(asset => (
            <div key={asset.id} onClick={() => setSelected(asset)} className={`group cursor-pointer bg-white rounded-lg border overflow-hidden hover:shadow-md transition-shadow ${selected?.id === asset.id ? 'ring-2 ring-gray-900' : 'border-gray-200'}`}>
              <div className="aspect-square bg-gray-100 relative overflow-hidden">
                {asset.mimeType?.startsWith('video/') ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <Film className="w-8 h-8 text-gray-400" />
                  </div>
                ) : (
                  <img src={asset.url} alt={asset.altText || asset.filename} className="w-full h-full object-cover" />
                )}
              </div>
              <div className="p-2">
                <p className="text-xs text-gray-700 truncate">{asset.filename}</p>
                <p className="text-[10px] text-gray-400">{formatSize(asset.size)}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3">File</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3 hidden md:table-cell">Type</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3 hidden md:table-cell">Size</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3 hidden lg:table-cell">Date</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(asset => (
                <tr key={asset.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-gray-100 overflow-hidden shrink-0">
                        {asset.mimeType?.startsWith('video/') ? (
                          <div className="w-full h-full flex items-center justify-center"><Film className="w-4 h-4 text-gray-400" /></div>
                        ) : (
                          <img src={asset.url} alt="" className="w-full h-full object-cover" />
                        )}
                      </div>
                      <span className="text-sm text-gray-900 truncate">{asset.filename}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500 hidden md:table-cell">{asset.mimeType}</td>
                  <td className="px-4 py-3 text-sm text-gray-500 hidden md:table-cell">{formatSize(asset.size)}</td>
                  <td className="px-4 py-3 text-sm text-gray-500 hidden lg:table-cell">{format(new Date(asset.createdAt), 'MMM d, yyyy')}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => copyUrl(asset.url)} className="p-1.5 text-gray-400 hover:text-gray-700"><Copy className="w-4 h-4" /></button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <button className="p-1.5 text-gray-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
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
      )}

      {selected && view === 'grid' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-lg max-w-lg w-full mx-4 overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="aspect-video bg-gray-100 relative">
              {selected.mimeType?.startsWith('video/') ? (
                <video src={selected.url} controls className="w-full h-full object-contain" />
              ) : (
                <img src={selected.url} alt={selected.altText || ''} className="w-full h-full object-contain" />
              )}
            </div>
            <div className="p-4 space-y-2">
              <p className="text-sm font-medium text-gray-900">{selected.filename}</p>
              <p className="text-xs text-gray-500">{selected.mimeType} &middot; {formatSize(selected.size)}</p>
              <div className="flex items-center gap-2 pt-2">
                <button onClick={() => copyUrl(selected.url)} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-gray-200 rounded-lg hover:bg-gray-50">
                  <Copy className="w-3.5 h-3.5" /> Copy URL
                </button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50">
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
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
