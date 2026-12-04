'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { enquirySchema } from '@/lib/validation'
import { toast } from 'sonner'
import { useState } from 'react'
import { Loader2 } from 'lucide-react'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
    resolver: zodResolver(enquirySchema)
  })

  async function onSubmit(data) {
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to submit')
      }
      toast.success('Message sent successfully!')
      setSubmitted(true)
      reset()
    } catch (err) {
      toast.error(err.message)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-green-100 rounded-full">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--color-heading-text)' }}>
          Thank you for reaching out
        </h3>
        <p className="text-sm mb-6" style={{ color: 'var(--color-muted-text)' }}>
          We&apos;ve received your message and will get back to you shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-sm font-medium underline"
          style={{ color: 'var(--color-accent)' }}
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-heading-text)' }}>Name</label>
          <input
            {...register('name')}
            className="w-full px-4 py-2.5 text-sm border outline-none focus:ring-2 focus:ring-[var(--color-accent)]/20"
            style={{ borderColor: errors.name ? '#ef4444' : 'var(--color-border)', borderRadius: 'var(--radius-base)' }}
            placeholder="Your full name"
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-heading-text)' }}>Email</label>
          <input
            {...register('email')}
            type="email"
            className="w-full px-4 py-2.5 text-sm border outline-none focus:ring-2 focus:ring-[var(--color-accent)]/20"
            style={{ borderColor: errors.email ? '#ef4444' : 'var(--color-border)', borderRadius: 'var(--radius-base)' }}
            placeholder="you@company.com"
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-heading-text)' }}>Phone</label>
          <input
            {...register('phone')}
            className="w-full px-4 py-2.5 text-sm border outline-none focus:ring-2 focus:ring-[var(--color-accent)]/20"
            style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }}
            placeholder="+91 XXXXX XXXXX"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-heading-text)' }}>Subject</label>
          <input
            {...register('subject')}
            className="w-full px-4 py-2.5 text-sm border outline-none focus:ring-2 focus:ring-[var(--color-accent)]/20"
            style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius-base)' }}
            placeholder="Project enquiry"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-heading-text)' }}>Message</label>
        <textarea
          {...register('message')}
          rows={5}
          className="w-full px-4 py-2.5 text-sm border outline-none focus:ring-2 focus:ring-[var(--color-accent)]/20 resize-none"
          style={{ borderColor: errors.message ? '#ef4444' : 'var(--color-border)', borderRadius: 'var(--radius-base)' }}
          placeholder="Tell us about your project..."
        />
        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center gap-2 px-8 py-3 text-sm font-medium disabled:opacity-50"
        style={{
          background: 'var(--color-button-bg, var(--color-accent))',
          color: 'var(--color-button-text, #fff)',
          borderRadius: 'var(--radius-button)'
        }}
      >
        {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}
