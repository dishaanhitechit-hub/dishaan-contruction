'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Loader2, Check, Palette } from 'lucide-react'
import { themePresets as THEME_PRESETS } from '@/config/theme-presets'

export default function ThemeAdmin() {
  const [themes, setThemes] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeId, setActiveId] = useState(null)
  const [editConfig, setEditConfig] = useState(null)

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

  async function applyPreset(preset) {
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
      toast.success(`Applied "${preset.name}" preset`)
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
      toast.success('Colors saved')
      fetchThemes()
    } else toast.error('Failed to save')
    setSaving(false)
  }

  function updateColor(path, value) {
    setEditConfig(prev => {
      const next = JSON.parse(JSON.stringify(prev))
      const parts = path.split('.')
      let obj = next
      for (let i = 0; i < parts.length - 1; i++) obj = obj[parts[i]]
      obj[parts[parts.length - 1]] = value
      return next
    })
  }

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-gray-400" /></div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Theme & Appearance</h1>
          <p className="text-sm text-gray-500 mt-1">Customize the look of your website</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Presets */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Theme Presets</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {THEME_PRESETS.map(preset => {
              const isActive = themes.find(t => t.isActive)?.name === preset.name
              return (
                <button
                  key={preset.name}
                  onClick={() => applyPreset(preset)}
                  disabled={saving}
                  className={`relative p-4 rounded-lg border-2 text-left transition-all ${isActive ? 'border-gray-900 bg-gray-50' : 'border-gray-200 hover:border-gray-400'}`}
                >
                  {isActive && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-gray-900 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                  <div className="flex gap-1.5 mb-3">
                    {[preset.config.colors.primary, preset.config.colors.secondary, preset.config.colors.accent, preset.config.colors.background].map((c, i) => (
                      <div key={i} className="w-6 h-6 rounded-full border border-gray-200" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                  <p className="text-sm font-medium text-gray-900">{preset.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{preset.config.typography?.headingFont || 'Default'} + {preset.config.typography?.bodyFont || 'Default'}</p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Custom Colors */}
        {editConfig && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-gray-900">Customize Active Theme</h2>
              <button onClick={saveCustomColors} disabled={saving} className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 disabled:opacity-50">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Palette className="w-4 h-4" />}
                Save Changes
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Primary', path: 'colors.primary' },
                { label: 'Secondary', path: 'colors.secondary' },
                { label: 'Accent', path: 'colors.accent' },
                { label: 'Background', path: 'colors.background' },
                { label: 'Surface', path: 'colors.surface' },
                { label: 'Text', path: 'colors.text' },
                { label: 'Text Light', path: 'colors.textLight' },
                { label: 'Border', path: 'colors.border' },
              ].map(item => {
                const value = item.path.split('.').reduce((o, k) => o?.[k], editConfig) || '#000000'
                return (
                  <div key={item.path}>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">{item.label}</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={value}
                        onChange={e => updateColor(item.path, e.target.value)}
                        className="w-8 h-8 rounded cursor-pointer border border-gray-200"
                      />
                      <input
                        type="text"
                        value={value}
                        onChange={e => updateColor(item.path, e.target.value)}
                        className="flex-1 px-2 py-1.5 text-xs border border-gray-200 rounded font-mono"
                      />
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Heading Font</label>
                <input
                  type="text"
                  value={editConfig?.typography?.headingFont || ''}
                  onChange={e => updateColor('typography.headingFont', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Body Font</label>
                <input
                  type="text"
                  value={editConfig?.typography?.bodyFont || ''}
                  onChange={e => updateColor('typography.bodyFont', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg"
                />
              </div>
            </div>

            {/* Live Preview */}
            <div className="mt-6 pt-4 border-t">
              <h3 className="text-xs font-medium text-gray-500 mb-3">Preview</h3>
              <div className="rounded-lg overflow-hidden border border-gray-200" style={{ backgroundColor: editConfig?.colors?.background || '#fff' }}>
                <div className="h-12 flex items-center px-4" style={{ backgroundColor: editConfig?.colors?.primary || '#1a1a1a' }}>
                  <span className="text-sm font-medium" style={{ color: editConfig?.colors?.surface || '#fff' }}>Header Preview</span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2" style={{ color: editConfig?.colors?.text || '#1a1a1a', fontFamily: editConfig?.typography?.headingFont }}>
                    Sample Heading
                  </h3>
                  <p className="text-sm mb-4" style={{ color: editConfig?.colors?.textLight || '#666', fontFamily: editConfig?.typography?.bodyFont }}>
                    This is how body text looks with the current theme settings.
                  </p>
                  <div className="flex gap-2">
                    <span className="px-4 py-2 rounded text-sm text-white" style={{ backgroundColor: editConfig?.colors?.primary || '#1a1a1a' }}>Primary</span>
                    <span className="px-4 py-2 rounded text-sm text-white" style={{ backgroundColor: editConfig?.colors?.accent || '#d97706' }}>Accent</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Saved Themes */}
        {themes.length > 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Saved Themes</h2>
            <div className="space-y-2">
              {themes.map(theme => (
                <div key={theme.id} className={`flex items-center justify-between p-3 rounded-lg border ${theme.isActive ? 'border-gray-900 bg-gray-50' : 'border-gray-200'}`}>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                      {[theme.config?.colors?.primary, theme.config?.colors?.accent, theme.config?.colors?.background].filter(Boolean).map((c, i) => (
                        <div key={i} className="w-4 h-4 rounded-full border border-gray-200" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    <span className="text-sm font-medium text-gray-900">{theme.name}</span>
                    {theme.isActive && <span className="text-xs bg-gray-900 text-white px-2 py-0.5 rounded-full">Active</span>}
                  </div>
                  {!theme.isActive && (
                    <button onClick={() => activateTheme(theme.id)} disabled={saving} className="text-xs text-gray-600 hover:text-gray-900">
                      Activate
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
