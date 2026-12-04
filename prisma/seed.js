const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

const themePresets = [
  {
    name: 'Industrial Charcoal',
    isPreset: true,
    isActive: true,
    config: JSON.stringify({
      colors: {
        primary: '#2D2D2D', secondary: '#6B7280', accent: '#D97706',
        background: '#FFFFFF', surface: '#F9FAFB', headingText: '#111827',
        bodyText: '#374151', mutedText: '#9CA3AF', border: '#E5E7EB',
        headerBg: 'rgba(17,17,17,0.9)', footerBg: '#111827',
        buttonBg: '#2D2D2D', buttonText: '#FFFFFF'
      },
      typography: {
        headingFont: 'Inter', bodyFont: 'Inter', navFont: 'Inter',
        baseFontSize: '16px', headingWeight: '700', bodyWeight: '400'
      },
      design: {
        borderRadius: '4px', buttonRadius: '4px', containerWidth: '1280px',
        sectionSpacing: '96px', animationIntensity: 'medium',
        headerStyle: 'transparent', footerStyle: 'dark'
      }
    })
  },
  {
    name: 'Corporate Navy',
    isPreset: true,
    config: JSON.stringify({
      colors: {
        primary: '#1E3A5F', secondary: '#4A6FA5', accent: '#2196F3',
        background: '#FFFFFF', surface: '#F5F7FA', headingText: '#0D1B2A',
        bodyText: '#334155', mutedText: '#94A3B8', border: '#E2E8F0',
        headerBg: 'rgba(13,27,42,0.92)', footerBg: '#0D1B2A',
        buttonBg: '#1E3A5F', buttonText: '#FFFFFF'
      },
      typography: {
        headingFont: 'Inter', bodyFont: 'Inter', navFont: 'Inter',
        baseFontSize: '16px', headingWeight: '700', bodyWeight: '400'
      },
      design: {
        borderRadius: '6px', buttonRadius: '6px', containerWidth: '1280px',
        sectionSpacing: '96px', animationIntensity: 'medium',
        headerStyle: 'transparent', footerStyle: 'dark'
      }
    })
  },
  {
    name: 'Construction Orange',
    isPreset: true,
    config: JSON.stringify({
      colors: {
        primary: '#333333', secondary: '#555555', accent: '#E87A2E',
        background: '#FFFFFF', surface: '#F7F7F7', headingText: '#1A1A1A',
        bodyText: '#404040', mutedText: '#999999', border: '#E0E0E0',
        headerBg: 'rgba(26,26,26,0.92)', footerBg: '#1A1A1A',
        buttonBg: '#E87A2E', buttonText: '#FFFFFF'
      },
      typography: {
        headingFont: 'Inter', bodyFont: 'Inter', navFont: 'Inter',
        baseFontSize: '16px', headingWeight: '800', bodyWeight: '400'
      },
      design: {
        borderRadius: '4px', buttonRadius: '4px', containerWidth: '1280px',
        sectionSpacing: '96px', animationIntensity: 'medium',
        headerStyle: 'transparent', footerStyle: 'dark'
      }
    })
  }
]

const defaultSettings = [
  { key: 'company_name', value: 'Dishaan Infrastructure', type: 'string', group: 'company' },
  { key: 'company_description', value: 'Building Tomorrow\'s Infrastructure Today', type: 'string', group: 'company' },
  { key: 'company_address', value: '123 Construction Avenue, New Delhi, India', type: 'string', group: 'company' },
  { key: 'company_phone', value: '+91 98765 43210', type: 'string', group: 'company' },
  { key: 'company_email', value: 'info@dishaaninfra.com', type: 'string', group: 'company' },
  { key: 'website_title', value: 'Dishaan Infrastructure | Premium Construction & Infrastructure', type: 'string', group: 'seo' },
  { key: 'meta_description', value: 'Dishaan Infrastructure delivers world-class construction, infrastructure development, and project management solutions across residential, commercial, and industrial sectors.', type: 'string', group: 'seo' },
  { key: 'copyright_text', value: '© 2024 Dishaan Infrastructure. All rights reserved.', type: 'string', group: 'general' },
  { key: 'erp_portal_url', value: '', type: 'string', group: 'general' },
  { key: 'erp_portal_label', value: 'Employee Portal', type: 'string', group: 'general' },
  { key: 'erp_portal_enabled', value: 'false', type: 'boolean', group: 'general' },
  { key: 'erp_portal_header', value: 'true', type: 'boolean', group: 'general' },
  { key: 'erp_portal_footer', value: 'true', type: 'boolean', group: 'general' },
  { key: 'admin_login_header', value: 'false', type: 'boolean', group: 'general' },
  { key: 'admin_login_footer', value: 'true', type: 'boolean', group: 'general' },
  { key: 'social_linkedin', value: '', type: 'string', group: 'social' },
  { key: 'social_facebook', value: '', type: 'string', group: 'social' },
  { key: 'social_twitter', value: '', type: 'string', group: 'social' },
  { key: 'social_instagram', value: '', type: 'string', group: 'social' },
  { key: 'social_youtube', value: '', type: 'string', group: 'social' },
]

const defaultNav = [
  { label: 'Home', href: '/', sortOrder: 0, location: 'header' },
  { label: 'About', href: '/about', sortOrder: 1, location: 'header' },
  { label: 'Services', href: '/services', sortOrder: 2, location: 'header' },
  { label: 'Projects', href: '/projects', sortOrder: 3, location: 'header' },
  { label: 'Clients', href: '/clients', sortOrder: 4, location: 'header' },
  { label: 'Careers', href: '/careers', sortOrder: 5, location: 'header' },
  { label: 'News', href: '/news', sortOrder: 6, location: 'header' },
  { label: 'Contact', href: '/contact', sortOrder: 7, location: 'header' },
]

const defaultServices = [
  {
    title: 'Commercial Construction',
    slug: 'commercial-construction',
    excerpt: 'Building state-of-the-art commercial spaces that drive business growth and inspire productivity.',
    description: '<p>Our commercial construction division delivers high-quality office complexes, retail centers, and mixed-use developments. We combine innovative design with practical construction methods to create spaces that meet the demands of modern business.</p><p>From ground-up construction to major renovations, our team brings decades of experience to every commercial project. We work closely with architects, engineers, and business owners to deliver spaces that are functional, attractive, and built to last.</p>',
    icon: 'Building2',
    status: 'published',
    sortOrder: 0
  },
  {
    title: 'Residential Development',
    slug: 'residential-development',
    excerpt: 'Creating premium residential communities with attention to quality, comfort, and sustainable living.',
    description: '<p>We develop residential projects ranging from luxury apartments to integrated townships. Every home we build reflects our commitment to quality materials, thoughtful design, and sustainable construction practices.</p>',
    icon: 'Home',
    status: 'published',
    sortOrder: 1
  },
  {
    title: 'Infrastructure Development',
    slug: 'infrastructure-development',
    excerpt: 'Delivering critical infrastructure projects including roads, bridges, and utilities that connect communities.',
    description: '<p>Our infrastructure division handles large-scale projects including highways, bridges, water treatment facilities, and power distribution networks. We bring engineering excellence to every public infrastructure project.</p>',
    icon: 'Route',
    status: 'published',
    sortOrder: 2
  },
  {
    title: 'Industrial Construction',
    slug: 'industrial-construction',
    excerpt: 'Constructing specialized industrial facilities designed for efficiency, safety, and long-term operational performance.',
    description: '<p>We build manufacturing plants, warehouses, processing facilities, and specialized industrial structures. Our industrial construction team understands the unique requirements of heavy industry and delivers facilities optimized for operational efficiency.</p>',
    icon: 'Factory',
    status: 'published',
    sortOrder: 3
  },
  {
    title: 'Project Management',
    slug: 'project-management',
    excerpt: 'End-to-end project management ensuring delivery on time, within budget, and to specification.',
    description: '<p>Our project management services cover every phase from pre-construction planning through final handover. We use advanced scheduling, cost control, and quality management systems to keep projects on track.</p>',
    icon: 'ClipboardCheck',
    status: 'published',
    sortOrder: 4
  },
  {
    title: 'Renovation & Restoration',
    slug: 'renovation-restoration',
    excerpt: 'Breathing new life into existing structures through expert renovation and heritage restoration work.',
    description: '<p>We specialize in transforming aging structures into modern, functional spaces while preserving architectural heritage where appropriate. Our renovation team handles everything from structural upgrades to complete interior overhauls.</p>',
    icon: 'Hammer',
    status: 'published',
    sortOrder: 5
  }
]

const defaultProjectCategories = [
  { name: 'Commercial', slug: 'commercial', sortOrder: 0 },
  { name: 'Residential', slug: 'residential', sortOrder: 1 },
  { name: 'Infrastructure', slug: 'infrastructure', sortOrder: 2 },
  { name: 'Industrial', slug: 'industrial', sortOrder: 3 },
  { name: 'Renovation', slug: 'renovation', sortOrder: 4 }
]

const defaultProjects = [
  {
    title: 'Metro City Business Park',
    slug: 'metro-city-business-park',
    excerpt: 'A 500,000 sq ft commercial complex featuring modern office spaces and retail areas.',
    description: '<p>This landmark commercial development spans 12 acres and includes three office towers, a retail podium, and extensive landscaped areas. The project was delivered 2 months ahead of schedule.</p>',
    location: 'New Delhi, India',
    clientName: 'Demo Client',
    projectStatus: 'completed',
    featured: true,
    status: 'published',
    sortOrder: 0,
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80'
  },
  {
    title: 'Riverside Heights Township',
    slug: 'riverside-heights-township',
    excerpt: 'An integrated residential township with 1,200 premium apartments and community amenities.',
    description: '<p>Riverside Heights is a demonstration of our residential development capabilities. This integrated township features premium apartments, a clubhouse, swimming pool, parks, and commercial spaces.</p>',
    location: 'Mumbai, India',
    projectStatus: 'completed',
    featured: true,
    status: 'published',
    sortOrder: 1,
    coverImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80'
  },
  {
    title: 'Eastern Expressway Extension',
    slug: 'eastern-expressway-extension',
    excerpt: 'A 45-kilometer highway extension connecting industrial zones to the national highway network.',
    description: '<p>This major infrastructure project involved the construction of a 45km, 4-lane expressway with 3 interchange bridges and 2 flyovers. The project improved connectivity for over 500,000 residents.</p>',
    location: 'Gujarat, India',
    projectStatus: 'completed',
    featured: true,
    status: 'published',
    sortOrder: 2,
    coverImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80'
  },
  {
    title: 'GreenTech Manufacturing Facility',
    slug: 'greentech-manufacturing-facility',
    excerpt: 'A 200,000 sq ft advanced manufacturing plant with integrated clean energy systems.',
    description: '<p>This state-of-the-art manufacturing facility was designed for efficiency and sustainability. The project includes solar panels, rainwater harvesting, and advanced waste management systems.</p>',
    location: 'Pune, India',
    projectStatus: 'completed',
    featured: false,
    status: 'published',
    sortOrder: 3,
    coverImage: 'https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?w=1200&q=80'
  },
  {
    title: 'Heritage Grand Hotel Restoration',
    slug: 'heritage-grand-hotel-restoration',
    excerpt: 'Complete restoration of a 1920s heritage building into a premium boutique hotel.',
    description: '<p>This meticulous restoration project preserved the original architectural character while adding modern amenities and structural reinforcements. The 80-room boutique hotel now operates as a luxury heritage property.</p>',
    location: 'Jaipur, India',
    projectStatus: 'completed',
    featured: false,
    status: 'published',
    sortOrder: 4,
    coverImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80'
  },
  {
    title: 'Central Water Treatment Plant',
    slug: 'central-water-treatment-plant',
    excerpt: 'A 100 MLD water treatment plant serving a metropolitan population of 2 million.',
    description: '<p>This critical infrastructure project provides clean drinking water to a growing metropolitan area. The plant uses advanced filtration and purification technology.</p>',
    location: 'Bangalore, India',
    projectStatus: 'in_progress',
    featured: false,
    status: 'published',
    sortOrder: 5,
    coverImage: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=1200&q=80'
  }
]

const defaultTestimonials = [
  {
    author: 'Demonstration Testimonial',
    role: 'Managing Director',
    company: 'Sample Corporation',
    content: 'Working with Dishaan Infrastructure has been an outstanding experience. Their professionalism, attention to detail, and commitment to quality are truly remarkable. They delivered our project on time and exceeded our expectations.',
    rating: 5,
    featured: true,
    status: 'published',
    sortOrder: 0
  },
  {
    author: 'Demo Review',
    role: 'Director of Operations',
    company: 'Example Industries',
    content: 'The team\'s expertise in industrial construction is exceptional. They understood our complex requirements and delivered a facility that perfectly meets our operational needs. Highly recommended for any large-scale construction project.',
    rating: 5,
    featured: true,
    status: 'published',
    sortOrder: 1
  },
  {
    author: 'Sample Feedback',
    role: 'Chief Executive',
    company: 'Demonstration Holdings',
    content: 'From planning through completion, Dishaan Infrastructure maintained the highest standards of quality and safety. Their project management capabilities are world-class, and their team is a pleasure to work with.',
    rating: 5,
    featured: true,
    status: 'published',
    sortOrder: 2
  }
]

const defaultTeamMembers = [
  {
    name: 'Demonstration CEO',
    role: 'Chief Executive Officer',
    department: 'Leadership',
    bio: 'With over 25 years of experience in construction and infrastructure development, our CEO leads the company vision for sustainable growth and engineering excellence.',
    featured: true,
    status: 'published',
    sortOrder: 0
  },
  {
    name: 'Demo COO',
    role: 'Chief Operating Officer',
    department: 'Leadership',
    bio: 'Overseeing day-to-day operations and project delivery, the COO ensures that every project meets our exacting standards of quality, safety, and timeliness.',
    featured: true,
    status: 'published',
    sortOrder: 1
  },
  {
    name: 'Sample CTO',
    role: 'Chief Technical Officer',
    department: 'Engineering',
    bio: 'Leading the engineering and technical division, the CTO brings innovative construction methodologies and advanced project delivery techniques to every project.',
    featured: true,
    status: 'published',
    sortOrder: 2
  },
  {
    name: 'Example Director',
    role: 'Director of Projects',
    department: 'Project Management',
    bio: 'Managing our portfolio of large-scale infrastructure and commercial projects, the Director of Projects ensures seamless coordination across all active developments.',
    featured: true,
    status: 'published',
    sortOrder: 3
  }
]

const homepageSections = [
  {
    type: 'hero_video',
    title: 'Hero',
    sortOrder: 0,
    config: JSON.stringify({
      headline: 'Building Tomorrow\'s Infrastructure Today',
      description: 'Delivering world-class construction, infrastructure development, and project management solutions across residential, commercial, and industrial sectors.',
      primaryCta: { text: 'View Our Projects', href: '/projects' },
      secondaryCta: { text: 'Get In Touch', href: '/contact' },
      overlayOpacity: 0.55,
      heroHeight: '100vh',
      contentAlignment: 'left',
      videoUrl: '',
      posterImage: ''
    })
  },
  {
    type: 'split_image_text',
    title: 'Company Introduction',
    sortOrder: 1,
    config: JSON.stringify({
      heading: 'Engineering Excellence Since Inception',
      content: 'We are a premier construction and infrastructure company committed to delivering exceptional quality across every project. Our team of experienced engineers, architects, and project managers brings decades of combined expertise to residential, commercial, industrial, and infrastructure developments.',
      image: '',
      imagePosition: 'right',
      stats: [
        { label: 'Years of Experience', value: '15+' },
        { label: 'Projects Completed', value: '200+' }
      ]
    })
  },
  {
    type: 'statistics',
    title: 'Company Statistics',
    sortOrder: 2,
    config: JSON.stringify({
      heading: 'Our Impact in Numbers',
      stats: [
        { value: '200+', label: 'Projects Delivered' },
        { value: '15+', label: 'Years Experience' },
        { value: '50M+', label: 'Sq Ft Constructed' },
        { value: '500+', label: 'Team Members' }
      ],
      background: 'dark'
    })
  },
  {
    type: 'services_grid',
    title: 'Core Services',
    sortOrder: 3,
    config: JSON.stringify({
      heading: 'What We Build',
      description: 'Comprehensive construction and infrastructure solutions tailored to meet the demands of modern development.',
      showAll: true,
      limit: 6
    })
  },
  {
    type: 'project_showcase',
    title: 'Featured Projects',
    sortOrder: 4,
    config: JSON.stringify({
      heading: 'Featured Work',
      description: 'A selection of our most significant construction and infrastructure projects.',
      showFeatured: true,
      limit: 3
    })
  },
  {
    type: 'split_image_text',
    title: 'Why Choose Us',
    sortOrder: 5,
    config: JSON.stringify({
      heading: 'Why Clients Choose Dishaan',
      content: 'We combine deep engineering expertise with modern project management practices to deliver results that exceed expectations. Our commitment to safety, quality, and sustainability sets us apart in every project we undertake.',
      image: '',
      imagePosition: 'left',
      features: [
        'On-time project delivery track record',
        'ISO-certified quality management systems',
        'Comprehensive safety protocols',
        'Sustainable construction practices',
        'Experienced engineering team',
        'Transparent project communication'
      ]
    })
  },
  {
    type: 'testimonials',
    title: 'Testimonials',
    sortOrder: 6,
    config: JSON.stringify({
      heading: 'What Our Clients Say',
      showFeatured: true,
      limit: 3
    })
  },
  {
    type: 'cta_banner',
    title: 'Contact CTA',
    sortOrder: 7,
    config: JSON.stringify({
      heading: 'Ready to Start Your Next Project?',
      description: 'Get in touch with our team to discuss how we can bring your construction vision to life.',
      primaryCta: { text: 'Contact Us', href: '/contact' },
      secondaryCta: { text: 'View Services', href: '/services' },
      background: 'primary'
    })
  }
]

async function main() {
  console.log('Seeding database...')

  // Theme presets
  for (const preset of themePresets) {
    await prisma.themeConfig.upsert({
      where: { name: preset.name },
      update: preset,
      create: preset
    })
  }
  console.log('  ✓ Theme presets')

  // Site settings
  for (const setting of defaultSettings) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting
    })
  }
  console.log('  ✓ Site settings')

  // Navigation
  await prisma.navItem.deleteMany()
  for (const nav of defaultNav) {
    await prisma.navItem.create({ data: nav })
  }
  console.log('  ✓ Navigation items')

  // Services
  for (const service of defaultServices) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: service,
      create: service
    })
  }
  console.log('  ✓ Services')

  // Project categories
  for (const cat of defaultProjectCategories) {
    await prisma.projectCategory.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat
    })
  }
  console.log('  ✓ Project categories')

  // Projects
  const commercialCat = await prisma.projectCategory.findUnique({ where: { slug: 'commercial' } })
  const residentialCat = await prisma.projectCategory.findUnique({ where: { slug: 'residential' } })
  const infraCat = await prisma.projectCategory.findUnique({ where: { slug: 'infrastructure' } })
  const industrialCat = await prisma.projectCategory.findUnique({ where: { slug: 'industrial' } })
  const renovationCat = await prisma.projectCategory.findUnique({ where: { slug: 'renovation' } })

  const categoryMap = {
    'metro-city-business-park': commercialCat?.id,
    'riverside-heights-township': residentialCat?.id,
    'eastern-expressway-extension': infraCat?.id,
    'greentech-manufacturing-facility': industrialCat?.id,
    'heritage-grand-hotel-restoration': renovationCat?.id,
    'central-water-treatment-plant': infraCat?.id,
  }

  for (const project of defaultProjects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: { ...project, categoryId: categoryMap[project.slug] || null },
      create: { ...project, categoryId: categoryMap[project.slug] || null }
    })
  }
  console.log('  ✓ Projects')

  // Testimonials
  for (const t of defaultTestimonials) {
    const existing = await prisma.testimonial.findFirst({ where: { author: t.author } })
    if (!existing) {
      await prisma.testimonial.create({ data: t })
    }
  }
  console.log('  ✓ Testimonials')

  // Team members
  for (const m of defaultTeamMembers) {
    const existing = await prisma.teamMember.findFirst({ where: { name: m.name } })
    if (!existing) {
      await prisma.teamMember.create({ data: m })
    }
  }
  console.log('  ✓ Team members')

  // Homepage
  const homepage = await prisma.page.upsert({
    where: { slug: 'home' },
    update: { title: 'Home', status: 'published' },
    create: { title: 'Home', slug: 'home', status: 'published', template: 'homepage' }
  })

  await prisma.pageSection.deleteMany({ where: { pageId: homepage.id } })
  for (const section of homepageSections) {
    await prisma.pageSection.create({
      data: { ...section, pageId: homepage.id }
    })
  }
  console.log('  ✓ Homepage sections')

  // Bootstrap admin
  const adminEmail = process.env.ADMIN_BOOTSTRAP_EMAIL || 'admin@example.com'
  const adminPassword = process.env.ADMIN_BOOTSTRAP_PASSWORD || 'admin123456'

  const existing = await prisma.adminUser.findUnique({ where: { email: adminEmail } })
  if (!existing) {
    const hash = await bcrypt.hash(adminPassword, 12)
    await prisma.adminUser.create({
      data: {
        email: adminEmail,
        passwordHash: hash,
        name: 'Admin',
        role: 'super_admin'
      }
    })
    console.log(`  ✓ Admin user created: ${adminEmail}`)
  } else {
    console.log('  ✓ Admin user already exists')
  }

  // Footer config
  const footerExists = await prisma.footerConfig.findFirst()
  if (!footerExists) {
    await prisma.footerConfig.create({
      data: {
        config: JSON.stringify({
          columns: [
            {
              title: 'Company',
              links: [
                { label: 'About Us', href: '/about' },
                { label: 'Our Team', href: '/about#team' },
                { label: 'Careers', href: '/careers' },
                { label: 'News', href: '/news' }
              ]
            },
            {
              title: 'Services',
              links: [
                { label: 'Commercial Construction', href: '/services/commercial-construction' },
                { label: 'Residential Development', href: '/services/residential-development' },
                { label: 'Infrastructure', href: '/services/infrastructure-development' },
                { label: 'Industrial', href: '/services/industrial-construction' }
              ]
            },
            {
              title: 'Projects',
              links: [
                { label: 'Featured Projects', href: '/projects' },
                { label: 'Commercial', href: '/projects?category=commercial' },
                { label: 'Residential', href: '/projects?category=residential' },
                { label: 'Infrastructure', href: '/projects?category=infrastructure' }
              ]
            }
          ]
        })
      }
    })
    console.log('  ✓ Footer config')
  }

  console.log('\nDatabase seeded successfully!')
}

main()
  .catch(e => {
    console.error('Seed error:', e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
