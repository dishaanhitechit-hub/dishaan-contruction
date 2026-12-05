'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Loader2, Plus, Trash2, Save, GripVertical, ExternalLink } from 'lucide-react'

export default function NavigationAdmin() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/navigation').then(r => r.json()).then(data => {
      setItems(data)
      setLoading(false)
    })
  }, [])

  function addItem() {
    setItems(prev => [...prev, {
      id: `new-${Date.now()}`,
      label: '',
      href: '/',
      sortOrder: prev.length,
      isExternal: false,
      isVisible: true
    }])
  }

  function updateItem(index, field, value) {
    setItems(prev => prev.map((item, i) => i === index ? { ...item, [field]: value } : item))
  }

  function removeItem(index) {
    setItems(prev => prev.filter((_, i) => i !== index))
  }

  function moveItem(index, direction) {
    setItems(prev => {
      const next = [...prev]
      const target = index + direction
      if (target < 0 || target >= next.length) return prev
      ;[next[index], next[target]] = [next[target], next[index]]
      return next.map((item, i) => ({ ...item, sortOrder: i }))
    })
  }

  async function handleSave() {
    const invalid = items.find(i => !i.label.trim() || !i.href.trim())
    if (invalid) {
      toast.error('All items need a label and URL')
      return
    }

    setSaving(true)
    try {
      const res = await fetch('/api/navigation', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: items.map((item, i) => ({ ...item, sortOrder: i })) })
      })
      if (!res.ok) throw new Error('Failed to save')
      const updated = await res.json()
      setItems(updated)
      toast.success('Navigation saved')
    } catch (err) {
      toast.error(err.message)
    }
    setSaving(false)
  }

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-800">Navigation</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Manage header navigation links</p>
        </div>
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <button onClick={addItem} className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg hover:bg-slate-50/50 transition-colors">
            <Plus className="w-4 h-4" /> Add Link
          </button>
          <button onClick={handleSave} disabled={saving} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        {items.length === 0 ? (
          <div className="text-center py-16 text-[13px] text-slate-400">
            No navigation items. Click &ldquo;Add Link&rdquo; to get started.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {items.map((item, index) => (
              <div key={item.id} className="flex items-center gap-3 px-4 py-2.5">
                <div className="flex flex-col gap-0.5 shrink-0">
                  <button onClick={() => moveItem(index, -1)} disabled={index === 0} className="p-0.5 text-gray-300 hover:text-gray-600 disabled:opacity-30">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                  </button>
                  <button onClick={() => moveItem(index, 1)} disabled={index === items.length - 1} className="p-0.5 text-gray-300 hover:text-gray-600 disabled:opacity-30">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={item.label}
                    onChange={e => updateItem(index, 'label', e.target.value)}
                    placeholder="Label"
                    className="px-3 py-2 text-sm border border-gray-200 rounded-lg"
                  />
                  <input
                    type="text"
                    value={item.href}
                    onChange={e => updateItem(index, 'href', e.target.value)}
                    placeholder="/path or https://..."
                    className="px-3 py-2 text-sm border border-gray-200 rounded-lg"
                  />
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <input type="checkbox" checked={!!item.isExternal} onChange={e => updateItem(index, 'isExternal', e.target.checked)} className="rounded" />
                      <ExternalLink className="w-3 h-3" /> External
                    </label>
                    <label className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      <input type="checkbox" checked={!!item.isVisible} onChange={e => updateItem(index, 'isVisible', e.target.checked)} className="rounded" />
                      Visible
                    </label>
                  </div>
                </div>

                <button onClick={() => removeItem(index)} className="p-1.5 text-gray-300 hover:text-red-600 shrink-0">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h3 className="text-xs font-medium text-slate-500 mb-2">Preview</h3>
        <div className="flex items-center gap-6">
          {items.filter(i => i.isVisible).map((item, i) => (
            <span key={i} className="text-[13px] text-slate-700">
              {item.label || '(untitled)'}
              {item.isExternal && <ExternalLink className="inline w-3 h-3 ml-1 text-gray-400" />}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
