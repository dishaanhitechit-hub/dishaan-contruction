'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { jobApplicationSchema } from '@/lib/validation'
import { toast } from 'sonner'
import { useState, useRef } from 'react'
import { Loader2, Upload } from 'lucide-react'

export default function ApplicationForm({ positionId }) {
  const [submitted, setSubmitted] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [resumeUrl, setResumeUrl] = useState('')
  const fileRef = useRef(null)

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
    resolver: zodResolver(jobApplicationSchema),
    defaultValues: { positionId }
  })

  async function handleFileUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await fetch('/api/media', { method: 'POST', body: formData })
      if (!res.ok) throw new Error('Upload failed')
      const data = await res.json()
      setResumeUrl(data.url)
      toast.success('Resume uploaded')
    } catch {
      toast.error('Failed to upload resume')
    }
    setUploading(false)
  }

  async function onSubmit(data) {
    try {
      const res = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, resumeUrl })
      })
      if (!res.ok) throw new Error('Failed to submit application')
      toast.success('Application submitted!')
      setSubmitted(true)
      reset()
    } catch (err) {
      toast.error(err.message)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center bg-green-100 rounded-full">
          <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h4 className="font-semibold mb-1" style={{ color: 'var(--color-heading-text)' }}>Application Submitted</h4>
        <p className="text-sm" style={{ color: 'var(--color-muted-text)' }}>We&apos;ll review your application and get back to you.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input type="hidden" {...register('positionId')} />
      <div>
        <label className="block text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text)' }}>Name</label>
        <input {...register('name')} className="w-full px-3 py-2 text-sm border" style={{ borderColor: errors.name ? '#ef4444' : 'var(--color-border)', borderRadius: 'var(--radius-base)' }} />
        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text)' }}>Email</label>
        <input {...register('email')} type="email" className="w-full px-3 py-2 text-sm border" style={{ borderColor: errors.email ? '#ef4444' : 'var(--color-border)', borderRadius: 'var(--radius-base)' }} />
        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text)' }}>Phone</label>
        <input {...register('phone')} className="w-full px-3 py-2 text-sm border" style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }} />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text)' }}>Resume</label>
        <input type="file" ref={fileRef} onChange={handleFileUpload} accept=".pdf,.doc,.docx" className="hidden" />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="w-full px-3 py-2 text-sm border flex items-center gap-2 justify-center"
          style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)', color: 'var(--color-muted-text)' }}
        >
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          {resumeUrl ? 'Resume uploaded' : 'Upload resume'}
        </button>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text)' }}>Cover Letter</label>
        <textarea {...register('coverLetter')} rows={4} className="w-full px-3 py-2 text-sm border resize-none" style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }} />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full px-6 py-3 text-sm font-medium disabled:opacity-50 flex items-center justify-center gap-2"
        style={{ background: 'var(--color-button-bg, var(--color-accent))', color: 'var(--color-button-text, #fff)', borderRadius: 'var(--radius-button)' }}
      >
        {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
        Submit Application
      </button>
    </form>
  )
}
