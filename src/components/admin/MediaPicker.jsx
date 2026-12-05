'use client'

import { useState, useRef } from 'react'
import { toast } from 'sonner'
import { Upload, X, Image, Film, Loader2, Eye, Search, Check } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

function formatSize(bytes) {
  if (!bytes) return ''
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / 1048576).toFixed(1) + ' MB'
}

export default function MediaPicker({ value, onChange, accept = 'image/*', label = 'Image' }) {
  const [uploading, setUploading] = useState(false)
  const [libraryOpen, setLibraryOpen] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [assets, setAssets] = useState([])
  const [loadingAssets, setLoadingAssets] = useState(false)
  const [librarySearch, setLibrarySearch] = useState('')
  const [libraryUploading, setLibraryUploading] = useState(false)
  const fileRef = useRef(null)
  const libraryFileRef = useRef(null)

  const isVideoAccept = accept === 'video/*' || accept === 'image/*,video/*'
  const isImageAccept = accept === 'image/*' || accept === 'image/*,video/*'

  async function handleUpload(e, fromLibrary = false) {
    const file = e.target.files?.[0]
    if (!file) return

    if (fromLibrary) setLibraryUploading(true)
    else setUploading(true)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/media', { method: 'POST', body: formData })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Upload failed')
      }
      const asset = await res.json()

      if (fromLibrary) {
        setAssets(prev => [asset, ...prev])
        toast.success(`Uploaded ${file.name}`)
      } else {
        onChange(asset.url)
        toast.success(`Uploaded ${file.name}`)
      }
    } catch (err) {
      toast.error(err.message)
    }

    if (fromLibrary) {
      setLibraryUploading(false)
      if (libraryFileRef.current) libraryFileRef.current.value = ''
    } else {
      setUploading(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  async function openLibrary() {
    setLibraryOpen(true)
    setLibrarySearch('')
    setLoadingAssets(true)
    try {
      const res = await fetch('/api/media')
      setAssets(await res.json())
    } catch {
      toast.error('Failed to load media')
    }
    setLoadingAssets(false)
  }

  function selectAsset(asset) {
    onChange(asset.url)
    setLibraryOpen(false)
  }

  function isVideo(url) {
    if (!url) return false
    return /\.(mp4|webm|mov|avi|mkv)$/i.test(url)
  }

  function filterAssets(list) {
    let filtered = list
    if (accept === 'image/*') {
      filtered = filtered.filter(a => a.mimeType?.startsWith('image/'))
    } else if (accept === 'video/*') {
      filtered = filtered.filter(a => a.mimeType?.startsWith('video/'))
    }
    if (librarySearch) {
      const q = librarySearch.toLowerCase()
      filtered = filtered.filter(a =>
        a.filename?.toLowerCase().includes(q) ||
        (a.altText || '').toLowerCase().includes(q)
      )
    }
    return filtered
  }

  return (
    <div>
      {value ? (
        <div className="border border-slate-200 bg-white overflow-hidden">
          <div className="flex items-start gap-3 p-3">
            <div className="w-20 h-20 shrink-0 bg-slate-100 overflow-hidden border border-slate-200">
              {isVideo(value) ? (
                <div className="w-full h-full flex items-center justify-center">
                  <Film className="w-6 h-6 text-slate-400" />
                </div>
              ) : (
                <img src={value} alt="" className="w-full h-full object-cover" />
              )}
            </div>
            <div className="flex-1 min-w-0 py-0.5">
              <p className="text-[12px] text-slate-600 truncate mb-2">{value.split('/').pop()}</p>
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  <Eye className="w-3 h-3" /> Preview
                </button>
                <button
                  type="button"
                  onClick={openLibrary}
                  className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  <Image className="w-3 h-3" /> Change
                </button>
                <button
                  type="button"
                  onClick={() => onChange('')}
                  className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-red-600 bg-red-50 hover:bg-red-100 transition-colors"
                >
                  <X className="w-3 h-3" /> Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          className="border border-dashed border-slate-300 bg-slate-50/50 py-5 px-4 text-center cursor-pointer hover:border-slate-400 hover:bg-slate-50 transition-colors"
          onClick={openLibrary}
        >
          {uploading ? (
            <Loader2 className="w-5 h-5 mx-auto mb-2 text-slate-400 animate-spin" />
          ) : (
            <Upload className="w-5 h-5 mx-auto mb-2 text-slate-300" />
          )}
          <p className="text-[12px] text-slate-500 mb-0.5">Click to select {label.toLowerCase()}</p>
          <p className="text-[11px] text-slate-400">Upload new or choose from media library</p>
        </div>
      )}

      <input
        ref={fileRef}
        type="file"
        accept={accept}
        onChange={e => handleUpload(e, false)}
        className="hidden"
      />
      <input
        ref={libraryFileRef}
        type="file"
        accept={accept}
        onChange={e => handleUpload(e, true)}
        className="hidden"
      />

      {/* Preview modal */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Preview</DialogTitle>
          </DialogHeader>
          <div className="bg-slate-50 overflow-hidden">
            {isVideo(value) ? (
              <video src={value} controls className="w-full max-h-[60vh] object-contain" />
            ) : (
              <img src={value} alt="" className="w-full max-h-[60vh] object-contain" />
            )}
          </div>
          <p className="text-[11px] text-slate-400 truncate mt-1">{value}</p>
        </DialogContent>
      </Dialog>

      {/* Library modal */}
      <Dialog open={libraryOpen} onOpenChange={setLibraryOpen}>
        <DialogContent className="max-w-5xl max-h-[85vh] flex flex-col !p-0 overflow-hidden" showCloseButton={false}>
          <div className="px-6 pt-5 pb-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-slate-800">
                {accept === 'video/*' ? 'Select Video' : accept === 'image/*' ? 'Select Image' : 'Select Media'}
              </h2>
              <button type="button" onClick={() => setLibraryOpen(false)} className="p-1.5 text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search files..."
                  value={librarySearch}
                  onChange={e => setLibrarySearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => libraryFileRef.current?.click()}
                disabled={libraryUploading}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[12px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50 shrink-0"
              >
                {libraryUploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                Upload New
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto bg-[#F0F2F5] border-t border-slate-200">
            {loadingAssets ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-5 h-5 animate-spin text-slate-400" />
              </div>
            ) : filterAssets(assets).length === 0 ? (
              <div className="text-center py-20">
                <div className="w-14 h-14 mx-auto mb-3 bg-white border-2 border-dashed border-slate-300 flex items-center justify-center">
                  <Upload className="w-6 h-6 text-slate-300" />
                </div>
                <p className="text-[13px] text-slate-500 mb-1">
                  {librarySearch ? 'No files match your search' : 'No media uploaded yet'}
                </p>
                <p className="text-[11px] text-slate-400 mb-4">Upload images or videos to get started</p>
                <button
                  type="button"
                  onClick={() => libraryFileRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[12px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" /> Upload File
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 p-5">
                {filterAssets(assets).map(asset => {
                  const selected = value === asset.url
                  return (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => selectAsset(asset)}
                      className={`relative overflow-hidden text-left transition-all group/item rounded-sm ${
                        selected
                          ? 'ring-3 ring-blue-500 ring-offset-2 ring-offset-[#F0F2F5] shadow-lg'
                          : 'shadow-sm hover:shadow-md hover:scale-[1.02]'
                      }`}
                    >
                      <div className="aspect-square bg-white relative overflow-hidden">
                        {asset.mimeType?.startsWith('video/') ? (
                          <div className="w-full h-full flex items-center justify-center bg-slate-100">
                            <Film className="w-6 h-6 text-slate-400" />
                          </div>
                        ) : (
                          <img src={asset.url} alt={asset.altText || asset.filename} className="w-full h-full object-cover" />
                        )}
                        {selected && (
                          <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
                            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                              <Check className="w-4 h-4 text-white" />
                            </div>
                          </div>
                        )}
                        {!selected && (
                          <div className="absolute inset-0 bg-black/0 group-hover/item:bg-black/10 transition-colors" />
                        )}
                      </div>
                      <div className={`px-2 py-1.5 ${selected ? 'bg-blue-50' : 'bg-white'}`}>
                        <p className={`text-[10px] truncate ${selected ? 'text-blue-700 font-medium' : 'text-slate-600'}`}>{asset.filename}</p>
                        {asset.size && (
                          <p className={`text-[9px] ${selected ? 'text-blue-500' : 'text-slate-400'}`}>{formatSize(asset.size)}</p>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
