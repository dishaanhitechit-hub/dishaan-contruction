import prisma from '@/lib/db'
import { getHrNews } from '@/lib/careers'
import Link from 'next/link'
import { format } from 'date-fns'
import { ArrowRight } from 'lucide-react'
import PageHero from '@/components/website/PageHero'
import AnimatedSection, { AnimatedItem } from '@/components/website/AnimatedSection'

// HR posts circulars from HRMS at any time
export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'News & Insights | Dishaan Hi-tech (India) Pvt. Ltd.',
  description: 'Latest news, updates, and insights from Dishaan Hi-tech (India) Pvt. Ltd.',
}

export default async function NewsPage() {
  const [own, fromHr] = await Promise.all([prisma.article.findMany({
    where: { status: 'published' },
    orderBy: { publishedAt: 'desc' },
    include: { author: { select: { name: true } } }
  }), getHrNews()])
  const articles = [
    ...own,
    ...(fromHr || []).map(n => ({ id: `hr-${n.id}`, slug: n.slug, title: n.title, excerpt: n.excerpt, category: n.category, coverImage: n.image, publishedAt: n.published_at }))
  ].sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0))

  return (
    <>
      <PageHero
        title="News & Insights"
        description="Updates, industry insights, and project announcements."
      />

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          {articles.length === 0 ? (
            <AnimatedSection variant="fadeUp" className="text-center py-20">
              <p style={{ color: 'var(--color-muted-text, #6B7280)' }}>No articles published yet. Check back soon.</p>
            </AnimatedSection>
          ) : (
            <AnimatedSection variant="staggerContainerSlow" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, i) => (
                <AnimatedItem key={article.id} variant="scaleFromCenter" custom={i}>
                  <Link href={`/news/${article.slug}`} className="group block">
                    <div className="aspect-[16/10] mb-4 overflow-hidden" style={{ borderRadius: 'var(--radius-base, 4px)' }}>
                      {article.coverImage ? (
                        <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                      ) : (
                        <div className="w-full h-full" style={{ background: 'linear-gradient(135deg, var(--color-primary, #022C42), #011520)' }} />
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs mb-2" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                      {article.category && <span>{article.category}</span>}
                      {article.publishedAt && <span>{format(new Date(article.publishedAt), 'MMM d, yyyy')}</span>}
                    </div>
                    <h2 className="text-lg font-medium mb-2 group-hover:text-[var(--color-accent)] transition-colors line-clamp-2" style={{
                      fontFamily: 'var(--font-heading)',
                      color: 'var(--color-heading-text, #212529)'
                    }}>
                      {article.title}
                    </h2>
                    {article.excerpt && (
                      <p className="text-sm line-clamp-2 mb-3" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
                        {article.excerpt}
                      </p>
                    )}
                    <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all" style={{ color: 'var(--color-accent, #ED8B00)' }}>
                      Read more <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </AnimatedItem>
              ))}
            </AnimatedSection>
          )}
        </div>
      </section>
    </>
  )
}
