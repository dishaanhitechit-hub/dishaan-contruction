import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Valid email required'),
  password: z.string().min(1, 'Password required')
})

export const serviceSchema = z.object({
  title: z.string().min(1, 'Title required').max(200),
  slug: z.string().min(1, 'Slug required').max(200).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase with hyphens'),
  excerpt: z.string().max(500).optional().nullable(),
  description: z.string().optional().nullable(),
  coverImage: z.string().optional().nullable(),
  icon: z.string().optional().nullable(),
  highlights: z.string().optional().default('[]'),
  gallery: z.string().optional().default('[]'),
  videoUrl: z.string().url().optional().nullable().or(z.literal('')),
  status: z.enum(['draft', 'published', 'unpublished']).default('draft'),
  sortOrder: z.coerce.number().int().default(0),
  metaTitle: z.string().max(200).optional().nullable(),
  metaDesc: z.string().max(500).optional().nullable()
})

export const projectSchema = z.object({
  title: z.string().min(1, 'Title required').max(200),
  slug: z.string().min(1, 'Slug required').max(200).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase with hyphens'),
  excerpt: z.string().max(500).optional().nullable(),
  description: z.string().optional().nullable(),
  coverImage: z.string().optional().nullable(),
  gallery: z.string().optional().default('[]'),
  videoUrl: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  clientName: z.string().optional().nullable(),
  clientId: z.string().optional().nullable(),
  completionDate: z.string().optional().nullable(),
  projectStatus: z.string().default('completed'),
  specs: z.string().optional().default('{}'),
  featured: z.coerce.boolean().default(false),
  status: z.enum(['draft', 'published', 'unpublished']).default('draft'),
  sortOrder: z.coerce.number().int().default(0),
  categoryId: z.string().optional().nullable(),
  metaTitle: z.string().max(200).optional().nullable(),
  metaDesc: z.string().max(500).optional().nullable()
})

export const clientSchema = z.object({
  name: z.string().min(1, 'Name required').max(200),
  slug: z.string().min(1, 'Slug required').max(200),
  logo: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  website: z.string().optional().nullable(),
  featured: z.coerce.boolean().default(false),
  sortOrder: z.coerce.number().int().default(0)
})

export const testimonialSchema = z.object({
  author: z.string().min(1, 'Author required'),
  role: z.string().optional().nullable(),
  company: z.string().optional().nullable(),
  content: z.string().min(1, 'Content required'),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  avatar: z.string().optional().nullable(),
  clientId: z.string().optional().nullable(),
  featured: z.coerce.boolean().default(false),
  status: z.enum(['draft', 'published']).default('draft'),
  sortOrder: z.coerce.number().int().default(0)
})

export const teamMemberSchema = z.object({
  name: z.string().min(1, 'Name required'),
  role: z.string().min(1, 'Role required'),
  department: z.string().optional().nullable(),
  bio: z.string().optional().nullable(),
  photo: z.string().optional().nullable(),
  email: z.string().email().optional().nullable().or(z.literal('')),
  phone: z.string().optional().nullable(),
  linkedin: z.string().optional().nullable(),
  sortOrder: z.coerce.number().int().default(0),
  featured: z.coerce.boolean().default(false),
  status: z.enum(['published', 'draft']).default('published')
})

export const articleSchema = z.object({
  title: z.string().min(1, 'Title required'),
  slug: z.string().min(1, 'Slug required'),
  excerpt: z.string().optional().nullable(),
  content: z.string().optional().nullable(),
  coverImage: z.string().optional().nullable(),
  category: z.string().optional().nullable(),
  status: z.enum(['draft', 'published', 'unpublished']).default('draft'),
  metaTitle: z.string().optional().nullable(),
  metaDesc: z.string().optional().nullable()
})

export const enquirySchema = z.object({
  name: z.string().min(1, 'Name required'),
  email: z.string().email('Valid email required'),
  phone: z.string().optional().nullable(),
  subject: z.string().optional().nullable(),
  message: z.string().min(1, 'Message required')
})

export const MAX_CV_BYTES = 10 * 1024 * 1024

export const jobApplicationSchema = z.object({
  jobId: z.coerce.number().int().positive(),
  name: z.string().trim().min(1, 'Enter your full name').max(150, 'Name is too long')
    .regex(/^[^<>/\\@]*$/, 'Enter your full name'),
  email: z.string().trim().max(120, 'Email is too long').email('Enter a valid email address'),
  phone: z.string().trim().max(20, 'Enter a valid phone number').regex(/^[+\d\s().-]+$/, 'Enter a valid phone number')
    .refine(v => { const n = v.replace(/\D/g, '').length; return n >= 10 && n <= 15 }, 'Enter a valid phone number'),
  coverLetter: z.string().trim().max(5000, 'Cover letter is too long (5,000 characters at most)').optional(),
  assessmentAnswer: z.string().trim().max(5000, 'Answer is too long (5,000 characters at most)').optional(),
  consent: z.literal(true, { error: 'Please agree before you submit' })
})

export const adminUserSchema = z.object({
  email: z.string().email('Valid email required'),
  name: z.string().min(1, 'Name required'),
  password: z.string().min(8, 'Password must be at least 8 characters').optional(),
  role: z.enum(['super_admin', 'content_admin', 'viewer']).default('content_admin'),
  isActive: z.coerce.boolean().default(true)
})

export const settingSchema = z.object({
  key: z.string().min(1),
  value: z.string(),
  type: z.string().default('string'),
  group: z.string().default('general')
})

export const pageSchema = z.object({
  title: z.string().min(1, 'Title required'),
  slug: z.string().min(1, 'Slug required'),
  description: z.string().optional().nullable(),
  status: z.enum(['draft', 'published', 'unpublished']).default('draft'),
  template: z.string().default('custom'),
  metaTitle: z.string().optional().nullable(),
  metaDesc: z.string().optional().nullable(),
  ogImage: z.string().optional().nullable()
})

export const pageSectionSchema = z.object({
  type: z.string().min(1),
  title: z.string().optional().nullable(),
  config: z.string().default('{}'),
  sortOrder: z.coerce.number().int().default(0),
  isEnabled: z.coerce.boolean().default(true)
})
