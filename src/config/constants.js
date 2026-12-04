export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  CONTENT_ADMIN: 'content_admin',
  VIEWER: 'viewer'
}

export const ROLE_LABELS = {
  super_admin: 'Super Admin',
  content_admin: 'Content Admin',
  viewer: 'Viewer'
}

export const STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  UNPUBLISHED: 'unpublished'
}

export const STATUS_LABELS = {
  draft: 'Draft',
  published: 'Published',
  unpublished: 'Unpublished'
}

export const APPLICATION_STATUS = {
  NEW: 'new',
  REVIEWING: 'reviewing',
  SHORTLISTED: 'shortlisted',
  REJECTED: 'rejected',
  HIRED: 'hired'
}

export const ENQUIRY_STATUS = {
  NEW: 'new',
  READ: 'read',
  RESPONDED: 'responded',
  CLOSED: 'closed'
}

export const JOB_TYPES = [
  'full-time',
  'part-time',
  'contract',
  'temporary',
  'internship'
]

export const PAGE_SECTION_TYPES = [
  { value: 'hero_video', label: 'Hero Video' },
  { value: 'hero_image', label: 'Hero Image' },
  { value: 'split_image_text', label: 'Split Image & Text' },
  { value: 'full_width_image', label: 'Full Width Image' },
  { value: 'project_showcase', label: 'Project Showcase' },
  { value: 'services_grid', label: 'Services Grid' },
  { value: 'statistics', label: 'Statistics' },
  { value: 'client_logos', label: 'Client Logos' },
  { value: 'testimonials', label: 'Testimonials' },
  { value: 'team_members', label: 'Team Members' },
  { value: 'image_gallery', label: 'Image Gallery' },
  { value: 'video_showcase', label: 'Video Showcase' },
  { value: 'india_map', label: 'India Map' },
  { value: 'cta_banner', label: 'CTA Banner' },
  { value: 'rich_text', label: 'Rich Text' },
  { value: 'timeline', label: 'Timeline' },
  { value: 'faq', label: 'FAQ' },
  { value: 'contact_section', label: 'Contact Section' }
]

export const ITEMS_PER_PAGE = 12
export const ADMIN_ITEMS_PER_PAGE = 20
