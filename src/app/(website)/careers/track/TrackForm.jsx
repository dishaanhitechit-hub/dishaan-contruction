'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'

const inputStyle = { borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }
const labelStyle = { color: 'var(--color-heading-text)' }

export default function TrackForm() {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/careers/find', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationId: form.get('applicationId'), email: form.get('email') })
      })
      const out = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(out.error || 'Please try again.')
      router.push(`/careers/track/${out.key}`)
    } catch (err) {
      setError(err instanceof TypeError ? 'No connection. Check your internet and try again.' : err.message)
      setBusy(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 p-6 border" style={inputStyle}>
      <div>
        <label htmlFor="applicationId" className="block text-sm font-medium mb-1" style={labelStyle}>Application ID</label>
        <input id="applicationId" name="applicationId" required maxLength={20} placeholder="DHT-26-XXXXXX" autoComplete="off" className="w-full px-3 py-2 text-sm border uppercase placeholder:normal-case" style={inputStyle} />
      </div>
      <div>
        <label htmlFor="trackEmail" className="block text-sm font-medium mb-1" style={labelStyle}>Email</label>
        <input id="trackEmail" name="email" type="email" required maxLength={120} className="w-full px-3 py-2 text-sm border" style={inputStyle} />
      </div>
      {error && <p role="alert" className="text-sm text-red-500">{error}</p>}
      <button
        type="submit"
        disabled={busy}
        className="w-full px-6 py-3 text-sm font-medium disabled:opacity-50 flex items-center justify-center gap-2"
        style={{ background: 'var(--color-button-bg, var(--color-accent))', color: 'var(--color-button-text, #fff)', borderRadius: 'var(--radius-button)' }}
      >
        {busy && <Loader2 className="w-4 h-4 animate-spin" />}
        Track application
      </button>
    </form>
  )
}
