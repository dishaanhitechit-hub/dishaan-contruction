'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { jobApplicationSchema, MAX_CV_BYTES } from '@/lib/validation'
import { toast } from 'sonner'
import { useState, useRef, useEffect } from 'react'
import { Loader2, Upload } from 'lucide-react'

export default function ApplicationForm({ jobId, assessment }) {
  const [submitted, setSubmitted] = useState(false)
  const [sentTo, setSentTo] = useState('')
  const [file, setFile] = useState(null)
  const [fileError, setFileError] = useState('')
  const [sendError, setSendError] = useState('')
  const fileRef = useRef(null)
  const doneRef = useRef(null)
  const [trap, setTrap] = useState('')

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(jobApplicationSchema),
    defaultValues: { jobId, name: '', email: '', phone: '', coverLetter: '', assessmentAnswer: '', consent: false }
  })

  // the thank-you note is much shorter than the form, so bring it into view
  useEffect(() => {
    if (submitted) doneRef.current?.scrollIntoView({ block: 'center' })
  }, [submitted])

  function checkFile(f) {
    if (!f) return 'Attach your CV'
    if (!/\.(pdf|docx)$/i.test(f.name)) return 'Upload your CV as a PDF or DOCX file'
    if (f.size > MAX_CV_BYTES) return 'Your CV must be 10 MB or smaller'
    return ''
  }

  function handleFile(e) {
    const picked = e.target.files?.[0]
    e.target.value = ''
    if (!picked) return
    const problem = checkFile(picked)
    setFileError(problem)
    setFile(problem ? null : picked)
  }

  async function onSubmit(data) {
    setSendError('')
    const problem = checkFile(file)
    setFileError(problem)
    if (assessment === 'required' && !data.assessmentAnswer) {
      setError('assessmentAnswer', { message: 'Answer the assessment to apply' }, { shouldFocus: true })
      return
    }
    if (problem) return

    const body = new FormData()
    body.append('jobId', jobId)
    body.append('name', data.name)
    body.append('email', data.email)
    body.append('phone', data.phone)
    body.append('coverLetter', data.coverLetter || '')
    body.append('assessmentAnswer', data.assessmentAnswer || '')
    body.append('consent', 'yes')
    body.append('company_site', trap)
    body.append('file', file)
    try {
      const res = await fetch('/api/careers', { method: 'POST', body })
      const out = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(out.error || 'Your application could not be sent. Please try again.')
      setSentTo(data.email)
      setSubmitted(true)
    } catch (err) {
      const message = err instanceof TypeError ? 'No connection. Check your internet and try again.' : err.message
      setSendError(message)
      toast.error(message)
    }
  }

  if (submitted) {
    return (
      <div ref={doneRef} role="status" className="text-center py-8">
        <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center bg-green-100 rounded-full">
          <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h4 className="font-semibold mb-1" style={{ color: 'var(--color-heading-text)' }}>Application Submitted</h4>
        <p className="text-sm" style={{ color: 'var(--color-muted-text)' }}>Thank you for applying! We are emailing your application ID and a link to track your application to <b className="break-all">{sentTo}</b>. If you don&apos;t see it in a few minutes, check your spam folder.</p>
        <p className="text-xs mt-3" style={{ color: 'var(--color-muted-text)' }}>If you had already applied for this job, your first application stays active and its details go to the email used then.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>Company site <input value={trap} onChange={e => setTrap(e.target.value)} name="company_site" tabIndex={-1} autoComplete="off" /></label>
      </div>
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
        <input {...register('phone')} type="tel" className="w-full px-3 py-2 text-sm border" style={{ borderColor: errors.phone ? '#ef4444' : 'var(--color-border)', borderRadius: 'var(--radius-base)' }} />
        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text)' }}>CV (PDF or DOCX, up to 10 MB)</label>
        <input type="file" ref={fileRef} onChange={handleFile} accept=".pdf,.docx" aria-label="CV" className="hidden" />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="w-full px-3 py-2 text-sm border flex items-center gap-2 justify-center"
          style={{ borderColor: fileError ? '#ef4444' : 'var(--color-border)', borderRadius: 'var(--radius-base)', color: 'var(--color-muted-text)' }}
        >
          <Upload className="w-4 h-4 shrink-0" />
          <span className="truncate">{file ? file.name : 'Choose file'}</span>
        </button>
        {fileError && <p className="text-xs text-red-500 mt-1">{fileError}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text)' }}>Cover Letter (optional)</label>
        <textarea {...register('coverLetter')} rows={4} className="w-full px-3 py-2 text-sm border resize-none" style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }} />
      </div>
      {assessment && (
        <div>
          <label htmlFor="assessmentAnswer" className="block text-sm font-medium mb-1" style={{ color: 'var(--color-heading-text)' }}>Assessment answer{assessment === 'optional' && ' (optional)'}</label>
          <textarea id="assessmentAnswer" {...register('assessmentAnswer')} rows={4} placeholder="Type your answer or paste a link to your work" className="w-full px-3 py-2 text-sm border resize-y" style={{ borderColor: errors.assessmentAnswer ? '#ef4444' : 'var(--color-border)', borderRadius: 'var(--radius-base)' }} />
          {errors.assessmentAnswer && <p className="text-xs text-red-500 mt-1">{errors.assessmentAnswer.message}</p>}
        </div>
      )}
      <div>
        <label className="flex items-start gap-2 text-xs cursor-pointer" style={{ color: 'var(--color-muted-text)' }}>
          <input type="checkbox" {...register('consent')} className="mt-0.5" />
          I agree that Dishaan Hi-tech may store and use these details and my CV for recruitment.
        </label>
        {errors.consent && <p className="text-xs text-red-500 mt-1">{errors.consent.message}</p>}
      </div>
      {sendError && <p role="alert" className="text-sm text-red-500">{sendError}</p>}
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
