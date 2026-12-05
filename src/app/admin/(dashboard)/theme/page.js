'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Loader2, Check, Palette, Type, Eye } from 'lucide-react'
import { themePresets as THEME_PRESETS } from '@/config/theme-presets'
import { POPULAR_FONTS } from '@/lib/google-fonts'

export default function ThemeAdmin() {
  const [themes, setThemes] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeId, setActiveId] = useState(null)
  const [editConfig, setEditConfig] = useState(null)
  const [selectedPreset, setSelectedPreset] = useState(null)
  const [hasChanges, setHasChanges] = useState(false)

  async function fetchThemes() {
    setLoading(true)
    const res = await fetch('/api/theme')
    const data = await res.json()
    setThemes(data)
    const active = data.find(t => t.isActive)
    if (active) {
      setActiveId(active.id)
      setEditConfig(active.config)
    }
    setHasChanges(false)
    setLoading(false)
  }

  useEffect(() => { fetchThemes() }, [])

  async function activateTheme(id) {
    setSaving(true)
    const res = await fetch('/api/theme', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, isActive: true })
    })
    if (res.ok) {
      toast.success('Theme activated')
      fetchThemes()
    } else toast.error('Failed to activate')
    setSaving(false)
  }

  function selectPreset(preset) {
    setSelectedPreset(preset.name)
    setEditConfig(preset.config)
    setHasChanges(true)
  }

  async function applyPreset() {
    if (!selectedPreset) return
    const preset = THEME_PRESETS.find(p => p.name === selectedPreset)
    if (!preset) return
    setSaving(true)
    const res = await fetch('/api/theme', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: preset.name,
        config: preset.config,
        isActive: true
      })
    })
    if (res.ok) {
      toast.success(`"${preset.name}" applied and activated`)
      setSelectedPreset(null)
      fetchThemes()
    } else toast.error('Failed to apply preset')
    setSaving(false)
  }

  async function saveCustomColors() {
    if (!activeId || !editConfig) return
    setSaving(true)
    const res = await fetch('/api/theme', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: activeId, config: editConfig })
    })
    if (res.ok) {
      toast.success('Theme saved')
      setHasChanges(false)
      fetchThemes()
    } else toast.error('Failed to save')
    setSaving(false)
  }

  function updateColor(path, value) {
    setHasChanges(true)
    setEditConfig(prev => {
      const next = JSON.parse(JSON.stringify(prev))
      const parts = path.split('.')
      let obj = next
      for (let i = 0; i < parts.length - 1; i++) obj = obj[parts[i]]
      obj[parts[parts.length - 1]] = value
      return next
    })
  }

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="w-5 h-5 animate-spin text-slate-400" /></div>

  const activeThemeName = themes.find(t => t.isActive)?.name

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-800">Theme & Appearance</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Active: <span className="font-medium text-slate-700">{activeThemeName || 'None'}</span>
          </p>
        </div>
        {hasChanges && (
          <div className="flex items-center gap-2 self-start sm:self-auto">
            {selectedPreset && (
              <button onClick={applyPreset} disabled={saving} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 disabled:opacity-50 transition-colors">
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                Apply Preset
              </button>
            )}
            {!selectedPreset && (
              <button onClick={saveCustomColors} disabled={saving} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 disabled:opacity-50 transition-colors">
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Palette className="w-3.5 h-3.5" />}
                Save Changes
              </button>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left column: presets + saved themes */}
        <div className="lg:col-span-2 space-y-4">
          {/* Presets */}
          <div className="bg-white border border-slate-200/80 p-5">
            <h2 className="text-[13px] font-semibold text-slate-700 mb-3">Theme Presets</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {THEME_PRESETS.map(preset => {
                const isActive = activeThemeName === preset.name && !selectedPreset
                const isSelected = selectedPreset === preset.name
                return (
                  <button
                    key={preset.name}
                    onClick={() => selectPreset(preset)}
                    disabled={saving}
                    className={`relative p-3 border text-left transition-all ${
                      isSelected ? 'border-blue-500 bg-blue-50/50 ring-1 ring-blue-500' :
                      isActive ? 'border-emerald-400 bg-emerald-50/30' :
                      'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {isActive && !isSelected && (
                      <div className="absolute top-2 right-2">
                        <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-sm">Active</span>
                      </div>
                    )}
                    {isSelected && (
                      <div className="absolute top-2 right-2">
                        <span className="text-[10px] font-medium text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded-sm">Selected</span>
                      </div>
                    )}
                    <div className="flex gap-1.5 mb-2.5">
                      {[preset.config.colors.primary, preset.config.colors.secondary, preset.config.colors.accent, preset.config.colors.background].map((c, i) => (
                        <div key={i} className="w-5 h-5 border border-slate-200/60" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    <p className="text-[13px] font-medium text-slate-800">{preset.name}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{preset.config.typography?.headingFont || 'Default'} + {preset.config.typography?.bodyFont || 'Default'}</p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Custom Colors */}
          {editConfig && (
            <div className="bg-white border border-slate-200/80 p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[13px] font-semibold text-slate-700">Customize Colors</h2>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: 'Primary', path: 'colors.primary' },
                  { label: 'Secondary', path: 'colors.secondary' },
                  { label: 'Accent', path: 'colors.accent' },
                  { label: 'Background', path: 'colors.background' },
                  { label: 'Surface', path: 'colors.surface' },
                  { label: 'Heading Text', path: 'colors.headingText' },
                  { label: 'Body Text', path: 'colors.bodyText' },
                  { label: 'Muted Text', path: 'colors.mutedText' },
                  { label: 'Border', path: 'colors.border' },
                  { label: 'Header Bg', path: 'colors.headerBg' },
                  { label: 'Footer Bg', path: 'colors.footerBg' },
                  { label: 'Button Bg', path: 'colors.buttonBg' },
                ].map(item => {
                  const value = item.path.split('.').reduce((o, k) => o?.[k], editConfig) || '#000000'
                  return (
                    <div key={item.path}>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">{item.label}</label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={value}
                          onChange={e => updateColor(item.path, e.target.value)}
                          className="w-7 h-7 cursor-pointer border border-slate-200 p-0.5"
                        />
                        <input
                          type="text"
                          value={value}
                          onChange={e => updateColor(item.path, e.target.value)}
                          className="flex-1 px-2 py-1 text-[11px] border border-slate-200 rounded font-mono focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-3">
                  <Type className="w-3.5 h-3.5 text-slate-400" />
                  <h3 className="text-[13px] font-semibold text-slate-700">Typography</h3>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    { label: 'Heading Font', path: 'typography.headingFont' },
                    { label: 'Body Font', path: 'typography.bodyFont' },
                    { label: 'Navigation Font', path: 'typography.navFont' },
                  ].map(item => {
                    const value = item.path.split('.').reduce((o, k) => o?.[k], editConfig) || ''
                    return (
                      <div key={item.path}>
                        <label className="block text-[11px] font-medium text-slate-500 mb-1">{item.label}</label>
                        <select
                          value={value}
                          onChange={e => updateColor(item.path, e.target.value)}
                          className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                          style={{ fontFamily: value || 'inherit' }}
                        >
                          <option value="">System Default</option>
                          {POPULAR_FONTS.map(font => (
                            <option key={font} value={font}>{font}</option>
                          ))}
                        </select>
                        {value && (
                          <p className="text-[11px] text-slate-400 mt-1" style={{ fontFamily: value }}>
                            The quick brown fox jumps over the lazy dog
                          </p>
                        )}
                      </div>
                    )
                  })}
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mt-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Heading Weight</label>
                    <select
                      value={editConfig?.typography?.headingWeight || '500'}
                      onChange={e => updateColor('typography.headingWeight', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                    >
                      {['300', '400', '500', '600', '700', '800'].map(w => (
                        <option key={w} value={w}>{w} — {w === '300' ? 'Light' : w === '400' ? 'Regular' : w === '500' ? 'Medium' : w === '600' ? 'Semi Bold' : w === '700' ? 'Bold' : 'Extra Bold'}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Base Font Size</label>
                    <select
                      value={editConfig?.typography?.baseFontSize || '16px'}
                      onChange={e => updateColor('typography.baseFontSize', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-[13px] border border-slate-200 rounded bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                    >
                      {['14px', '15px', '16px', '17px', '18px'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Saved Themes */}
          {themes.length > 0 && (
            <div className="bg-white border border-slate-200/80 p-5">
              <h2 className="text-[13px] font-semibold text-slate-700 mb-3">Saved Themes</h2>
              <div className="space-y-1.5">
                {themes.map(theme => (
                  <div key={theme.id} className={`flex items-center justify-between px-3 py-2.5 border transition-colors ${theme.isActive ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200 hover:border-slate-300'}`}>
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1">
                        {[theme.config?.colors?.primary, theme.config?.colors?.accent, theme.config?.colors?.background].filter(Boolean).map((c, i) => (
                          <div key={i} className="w-3.5 h-3.5 border border-slate-200/60" style={{ backgroundColor: c }} />
                        ))}
                      </div>
                      <span className="text-[13px] font-medium text-slate-800">{theme.name}</span>
                      {theme.isActive && <span className="text-[10px] font-medium text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded-sm">Active</span>}
                    </div>
                    {!theme.isActive && (
                      <button onClick={() => activateTheme(theme.id)} disabled={saving} className="text-[12px] text-slate-500 hover:text-blue-600 transition-colors">
                        Activate
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right column: live preview (sticky) */}
        {editConfig && (
          <div className="lg:col-span-1">
            <div className="sticky top-5">
              <div className="bg-white border border-slate-200/80 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Eye className="w-3.5 h-3.5 text-slate-400" />
                  <h2 className="text-[13px] font-semibold text-slate-700">Live Preview</h2>
                </div>
                <div className="overflow-hidden border border-slate-200" style={{ backgroundColor: editConfig?.colors?.background || '#fff' }}>
                  <div className="h-10 flex items-center px-3" style={{ backgroundColor: editConfig?.colors?.primary || '#1a1a1a' }}>
                    <span className="text-[12px] font-medium" style={{ color: editConfig?.colors?.surface || '#fff' }}>Header</span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-[15px] mb-1.5" style={{ color: editConfig?.colors?.headingText || '#1a1a1a', fontFamily: editConfig?.typography?.headingFont, fontWeight: editConfig?.typography?.headingWeight || '500' }}>
                      Sample Heading
                    </h3>
                    <p className="text-[12px] mb-3 leading-relaxed" style={{ color: editConfig?.colors?.mutedText || '#666', fontFamily: editConfig?.typography?.bodyFont }}>
                      This shows how body text appears with the current theme.
                    </p>
                    <div className="flex gap-2">
                      <span className="px-3 py-1.5 text-[11px] text-white" style={{ backgroundColor: editConfig?.colors?.primary || '#1a1a1a' }}>Primary</span>
                      <span className="px-3 py-1.5 text-[11px] text-white" style={{ backgroundColor: editConfig?.colors?.accent || '#d97706' }}>Accent</span>
                    </div>
                  </div>
                  <div className="h-8 flex items-center px-3" style={{ backgroundColor: editConfig?.colors?.footerBg || editConfig?.colors?.primary || '#1a1a1a' }}>
                    <span className="text-[10px]" style={{ color: editConfig?.colors?.mutedText || '#999' }}>Footer</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
