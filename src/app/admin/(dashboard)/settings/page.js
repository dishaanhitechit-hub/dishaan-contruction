'use client'

import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Loader2, Save } from 'lucide-react'

const settingGroups = [
  {
    title: 'Company Information',
    fields: [
      { key: 'company_name', label: 'Company Name', type: 'text' },
      { key: 'company_description', label: 'Company Description', type: 'text' },
      { key: 'company_address', label: 'Address', type: 'text' },
      { key: 'company_phone', label: 'Phone', type: 'text' },
      { key: 'company_email', label: 'Email', type: 'text' },
    ]
  },
  {
    title: 'SEO & Website',
    fields: [
      { key: 'website_title', label: 'Website Title', type: 'text' },
      { key: 'meta_description', label: 'Meta Description', type: 'textarea' },
      { key: 'copyright_text', label: 'Copyright Text', type: 'text' },
    ]
  },
  {
    title: 'Employee Portal / ERP',
    fields: [
      { key: 'erp_portal_url', label: 'ERP Portal URL', type: 'url' },
      { key: 'erp_portal_label', label: 'Portal Link Label', type: 'text' },
      { key: 'erp_portal_enabled', label: 'Enable Portal Link', type: 'boolean' },
      { key: 'erp_portal_header', label: 'Show in Header', type: 'boolean' },
      { key: 'erp_portal_footer', label: 'Show in Footer', type: 'boolean' },
    ]
  },
  {
    title: 'Admin Access',
    fields: [
      { key: 'admin_login_header', label: 'Show Admin Login in Header', type: 'boolean' },
      { key: 'admin_login_footer', label: 'Show Admin Login in Footer', type: 'boolean' },
    ]
  },
  {
    title: 'Social Media',
    fields: [
      { key: 'social_linkedin', label: 'LinkedIn URL', type: 'url' },
      { key: 'social_facebook', label: 'Facebook URL', type: 'url' },
      { key: 'social_twitter', label: 'Twitter/X URL', type: 'url' },
      { key: 'social_instagram', label: 'Instagram URL', type: 'url' },
      { key: 'social_youtube', label: 'YouTube URL', type: 'url' },
    ]
  }
]

export default function SettingsAdmin() {
  const [settings, setSettings] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/settings').then(r => r.json()).then(data => {
      setSettings(data)
      setLoading(false)
    })
  }, [])

  function handleChange(key, value) {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  async function handleSave() {
    setSaving(true)
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      })
      if (!res.ok) throw new Error('Failed to save')
      toast.success('Settings saved')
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
          <h1 className="text-lg font-semibold text-slate-800">Website Settings</h1>
          <p className="text-[13px] text-slate-500 mt-0.5">Configure your website and company information</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-white bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50 self-start sm:self-auto">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Settings
        </button>
      </div>

      <div className="space-y-6">
        {settingGroups.map(group => (
          <div key={group.title} className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">{group.title}</h2>
            <div className="space-y-4">
              {group.fields.map(field => (
                <div key={field.key}>
                  <label className="block text-[13px] font-medium text-slate-700 mb-1">{field.label}</label>
                  {field.type === 'boolean' ? (
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={settings[field.key] === 'true'}
                        onChange={e => handleChange(field.key, e.target.checked ? 'true' : 'false')}
                        className="rounded"
                      />
                      <span className="text-[13px] text-slate-600">Enabled</span>
                    </label>
                  ) : field.type === 'textarea' ? (
                    <textarea
                      value={settings[field.key] || ''}
                      onChange={e => handleChange(field.key, e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none"
                    />
                  ) : (
                    <input
                      type={field.type === 'url' ? 'url' : 'text'}
                      value={settings[field.key] || ''}
                      onChange={e => handleChange(field.key, e.target.value)}
                      className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
