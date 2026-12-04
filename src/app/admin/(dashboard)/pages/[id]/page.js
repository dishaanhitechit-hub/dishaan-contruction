'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Loader2, Plus, Trash2, Save, ArrowLeft, GripVertical, Eye, EyeOff, ChevronDown, ChevronUp } from 'lucide-react'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import Link from 'next/link'
import { PAGE_SECTION_TYPES } from '@/config/constants'

const INDIA_CITIES = [
  'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune',
  'Ahmedabad', 'Jaipur', 'Lucknow', 'Chandigarh', 'Bhopal', 'Patna', 'Guwahati',
  'Kochi', 'Indore', 'Nagpur', 'Visakhapatnam', 'Thiruvananthapuram', 'Coimbatore',
  'Surat', 'Vadodara', 'Noida', 'Gurgaon', 'Dehradun', 'Ranchi', 'Bhubaneswar', 'Raipur'
]

function LocationsEditor({ locations = [], onChange }) {
  function addLocation() {
    onChange([...locations, { name: '', projects: 0 }])
  }
  function updateLocation(i, field, value) {
    const next = locations.map((loc, idx) => idx === i ? { ...loc, [field]: field === 'projects' ? parseInt(value) || 0 : value } : loc)
    onChange(next)
  }
  function removeLocation(i) {
    onChange(locations.filter((_, idx) => idx !== i))
  }
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="block text-[11px] font-medium text-slate-500">Locations</label>
        <button type="button" onClick={addLocation} className="text-[12px] text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors">
          <Plus className="w-3 h-3" /> Add Location
        </button>
      </div>
      {locations.length === 0 && (
        <p className="text-[11px] text-slate-400 mb-2">No locations added. Default placeholder locations will be shown.</p>
      )}
      <div className="space-y-2">
        {locations.map((loc, i) => (
          <div key={i} className="flex items-center gap-2">
            <select
              value={loc.name}
              onChange={e => updateLocation(i, 'name', e.target.value)}
              className="flex-1 px-2 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 outline-none"
            >
              <option value="">Select city...</option>
              {INDIA_CITIES.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
            <input
              type="number"
              min="0"
              value={loc.projects || 0}
              onChange={e => updateLocation(i, 'projects', e.target.value)}
              className="w-20 px-2 py-1.5 text-[13px] border border-slate-200 rounded text-center focus:border-blue-500 outline-none"
              placeholder="Projects"
            />
            <button type="button" onClick={() => removeLocation(i)} className="p-1 text-slate-300 hover:text-red-600 transition-colors">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function SortableSection({ section, index, onUpdate, onRemove, onToggle }) {
  const [expanded, setExpanded] = useState(false)
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: section.id })

  const style = { transform: CSS.Transform.toString(transform), transition }

  let configObj = {}
  try {
    configObj = typeof section.config === 'string' ? JSON.parse(section.config) : (section.config || {})
  } catch {}

  function updateConfig(key, value) {
    const newConfig = { ...configObj, [key]: value }
    onUpdate(index, 'config', JSON.stringify(newConfig))
  }

  return (
    <div ref={setNodeRef} style={style} className={`bg-white border ${section.isVisible ? 'border-slate-200/80' : 'border-dashed border-slate-300 opacity-60'}`}>
      <div className="flex items-center gap-3 px-4 py-2.5">
        <button {...attributes} {...listeners} className="cursor-grab text-slate-300 hover:text-slate-500 touch-none">
          <GripVertical className="w-3.5 h-3.5" />
        </button>
        <div className="flex-1 min-w-0">
          <span className="text-[13px] font-medium text-slate-800">{PAGE_SECTION_TYPES.find(t => t.value === section.type)?.label || section.type.replace(/_/g, ' ')}</span>
          <span className="text-[11px] text-slate-400 ml-2">#{index + 1}</span>
        </div>
        <button onClick={() => onToggle(index)} className="p-1 text-slate-400 hover:text-slate-700 transition-colors">
          {section.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
        </button>
        <button onClick={() => setExpanded(!expanded)} className="p-1 text-slate-400 hover:text-slate-700 transition-colors">
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
        <button onClick={() => onRemove(index)} className="p-1 text-slate-300 hover:text-red-600 transition-colors">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {expanded && (
        <div className="px-4 pb-4 border-t border-slate-100 pt-3 space-y-3">
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">Section Type</label>
            <select value={section.type} onChange={e => onUpdate(index, 'type', e.target.value)} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none">
              {PAGE_SECTION_TYPES.map(t => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>

          {section.type === 'hero_video' ? (
            <>
              <div>
                <label className="block text-[11px] font-medium text-slate-500 mb-1">Headline</label>
                <input type="text" value={configObj.headline || ''} onChange={e => updateConfig('headline', e.target.value)} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Building Tomorrow's Infrastructure Today" />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-500 mb-1">Description</label>
                <textarea value={configObj.description || ''} onChange={e => updateConfig('description', e.target.value)} rows={2} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">Video URL</label>
                  <input type="text" value={configObj.videoUrl || ''} onChange={e => updateConfig('videoUrl', e.target.value)} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" placeholder="/uploads/videos/hero.mp4" />
                  <p className="text-[10px] text-slate-400 mt-1">Upload via Media, then paste path. Leave empty for default.</p>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">Poster Image</label>
                  <input type="text" value={configObj.posterImage || ''} onChange={e => updateConfig('posterImage', e.target.value)} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" placeholder="/uploads/images/hero-poster.jpg" />
                  <p className="text-[10px] text-slate-400 mt-1">Shown while video loads or on reduced motion.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">Primary CTA Text</label>
                  <input type="text" value={configObj.primaryCta?.text || ''} onChange={e => updateConfig('primaryCta', { ...configObj.primaryCta, text: e.target.value, href: configObj.primaryCta?.href || '/projects' })} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Explore Our Projects" />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">Primary CTA Link</label>
                  <input type="text" value={configObj.primaryCta?.href || ''} onChange={e => updateConfig('primaryCta', { ...configObj.primaryCta, text: configObj.primaryCta?.text || 'Explore Our Projects', href: e.target.value })} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" placeholder="/projects" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">Secondary CTA Text</label>
                  <input type="text" value={configObj.secondaryCta?.text || ''} onChange={e => updateConfig('secondaryCta', { ...configObj.secondaryCta, text: e.target.value, href: configObj.secondaryCta?.href || '/about' })} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" placeholder="About Our Company" />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">Secondary CTA Link</label>
                  <input type="text" value={configObj.secondaryCta?.href || ''} onChange={e => updateConfig('secondaryCta', { ...configObj.secondaryCta, text: configObj.secondaryCta?.text || 'About Our Company', href: e.target.value })} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" placeholder="/about" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">Overlay Opacity</label>
                  <input type="number" min="0" max="1" step="0.1" value={configObj.overlayOpacity ?? 0.5} onChange={e => updateConfig('overlayOpacity', parseFloat(e.target.value))} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">Hero Height</label>
                  <input type="text" value={configObj.heroHeight || '92vh'} onChange={e => updateConfig('heroHeight', e.target.value)} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" placeholder="92vh" />
                </div>
              </div>
            </>
          ) : section.type === 'india_map' ? (
            <>
              <div>
                <label className="block text-[11px] font-medium text-slate-500 mb-1">Heading</label>
                <input type="text" value={configObj.heading || ''} onChange={e => updateConfig('heading', e.target.value)} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Our Operational Presence" />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-500 mb-1">Description</label>
                <textarea value={configObj.description || ''} onChange={e => updateConfig('description', e.target.value)} rows={2} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none" placeholder="We operate across India..." />
              </div>
              <LocationsEditor
                locations={configObj.locations || []}
                onChange={locs => updateConfig('locations', locs)}
              />
            </>
          ) : (
            <>
              <div>
                <label className="block text-[11px] font-medium text-slate-500 mb-1">Heading</label>
                <input type="text" value={configObj.heading || ''} onChange={e => updateConfig('heading', e.target.value)} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-500 mb-1">Subheading</label>
                <input type="text" value={configObj.subheading || ''} onChange={e => updateConfig('subheading', e.target.value)} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-500 mb-1">Content / Description</label>
                <textarea value={configObj.content || configObj.description || ''} onChange={e => updateConfig('content', e.target.value)} rows={3} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">Background Image</label>
                  <input type="text" value={configObj.backgroundImage || ''} onChange={e => updateConfig('backgroundImage', e.target.value)} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" placeholder="/uploads/images/..." />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-500 mb-1">Background</label>
                  <select value={configObj.background || 'default'} onChange={e => updateConfig('background', e.target.value)} className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none">
                    <option value="default">Default</option>
                    <option value="dark">Dark</option>
                    <option value="accent">Accent</option>
                    <option value="light">Light</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {/* Raw JSON hidden from non-technical users */}
        </div>
      )}
    </div>
  )
}

export default function PageBuilder() {
  const { id } = useParams()
  const router = useRouter()
  const [page, setPage] = useState(null)
  const [sections, setSections] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [addDialogOpen, setAddDialogOpen] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  useEffect(() => {
    fetch(`/api/pages/${id}`)
      .then(r => r.json())
      .then(data => {
        setPage(data)
        setSections(data.sections?.map((s, i) => ({ ...s, id: s.id || `s-${i}` })) || [])
        setLoading(false)
      })
  }, [id])

  function handleDragEnd(event) {
    const { active, over } = event
    if (active.id !== over?.id) {
      setSections(prev => {
        const oldIndex = prev.findIndex(s => s.id === active.id)
        const newIndex = prev.findIndex(s => s.id === over.id)
        return arrayMove(prev, oldIndex, newIndex).map((s, i) => ({ ...s, sortOrder: i }))
      })
    }
  }

  function addSection(type) {
    setSections(prev => [...prev, {
      id: `new-${Date.now()}`,
      type,
      config: JSON.stringify({ heading: '', subheading: '', content: '' }),
      sortOrder: prev.length,
      isVisible: true
    }])
    setAddDialogOpen(false)
  }

  function updateSection(index, field, value) {
    setSections(prev => prev.map((s, i) => i === index ? { ...s, [field]: value } : s))
  }

  function removeSection(index) {
    setSections(prev => prev.filter((_, i) => i !== index))
  }

  function toggleSection(index) {
    setSections(prev => prev.map((s, i) => i === index ? { ...s, isVisible: !s.isVisible } : s))
  }

  async function handleSave() {
    setSaving(true)
    try {
      const res = await fetch(`/api/pages/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sections: sections.map((s, i) => ({
            type: s.type,
            config: s.config,
            sortOrder: i,
            isVisible: s.isVisible
          }))
        })
      })
      if (!res.ok) throw new Error('Failed to save')
      const updated = await res.json()
      setSections(updated.sections.map((s, i) => ({ ...s, id: s.id || `s-${i}` })))
      toast.success('Page saved')
    } catch (err) {
      toast.error(err.message)
    }
    setSaving(false)
  }

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>
  if (!page) return <div className="text-center py-20 text-[13px] text-slate-400">Page not found</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link href="/admin/pages" className="p-1.5 text-slate-400 hover:text-slate-700 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-lg font-semibold text-slate-800">{page.title}</h1>
            <p className="text-[13px] text-slate-500">/{page.slug} &middot; {sections.length} sections</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setAddDialogOpen(true)} className="inline-flex items-center gap-2 px-3 py-1.5 text-[13px] font-medium border border-slate-200 hover:border-slate-300 transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Section
          </button>
          <button onClick={handleSave} disabled={saving} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition-colors">
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            Save Page
          </button>
        </div>
      </div>

      {sections.length === 0 ? (
        <div className="text-center py-16 bg-white border-2 border-dashed border-slate-200">
          <p className="text-[13px] text-slate-400 mb-3">This page has no sections yet</p>
          <button onClick={() => setAddDialogOpen(true)} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add First Section
          </button>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-3">
              {sections.map((section, index) => (
                <SortableSection
                  key={section.id}
                  section={section}
                  index={index}
                  onUpdate={updateSection}
                  onRemove={removeSection}
                  onToggle={toggleSection}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Add Section</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-2 max-h-80 overflow-y-auto">
            {PAGE_SECTION_TYPES.map(type => (
              <button key={type.value} onClick={() => addSection(type.value)} className="text-left p-3 border border-slate-200 hover:border-blue-400 hover:bg-blue-50/30 transition-colors">
                <span className="text-[13px] font-medium text-slate-800 block">{type.label}</span>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
