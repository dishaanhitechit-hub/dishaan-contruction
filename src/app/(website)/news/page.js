import prisma from '@/lib/db'
import Link from 'next/link'
import { format } from 'date-fns'
import { ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'News & Insights | Dishaan Infrastructure',
  description: 'Latest news, updates, and insights from Dishaan Infrastructure.',
}

export default async function NewsPage() {
  const articles = await prisma.article.findMany({
    where: { status: 'published' },
    orderBy: { publishedAt: 'desc' },
    include: { author: { select: { name: true } } }
  })

  return (
    <>
      <section className="relative pt-32 pb-20 bg-[var(--color-primary,#2D2D2D)]">
        <div className="relative mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <div className="h-[3px] w-12 bg-[var(--color-accent,#D97706)] mb-6" />
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            News & Insights
          </h1>
          <p className="text-lg text-white/60 max-w-2xl">
            Updates, industry insights, and project announcements.
          </p>
        </div>
      </section>

      <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          {articles.length === 0 ? (
            <div className="text-center py-20">
              <p style={{ color: 'var(--color-muted-text)' }}>No articles published yet. Check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map(article => (
                <Link key={article.id} href={`/news/${article.slug}`} className="group block">
                  <div className="aspect-[16/10] mb-4 overflow-hidden" style={{ borderRadius: 'var(--radius-base)' }}>
                    {article.coverImage ? (
                      <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs mb-2" style={{ color: 'var(--color-muted-text)' }}>
                    {article.category && <span>{article.category}</span>}
                    {article.publishedAt && <span>{format(new Date(article.publishedAt), 'MMM d, yyyy')}</span>}
                  </div>
                  <h2 className="text-lg font-semibold mb-2 group-hover:text-[var(--color-accent)] transition-colors line-clamp-2" style={{
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--color-heading-text)'
                  }}>
                    {article.title}
                  </h2>
                  {article.excerpt && (
                    <p className="text-sm line-clamp-2 mb-3" style={{ color: 'var(--color-muted-text)' }}>
                      {article.excerpt}
                    </p>
                  )}
                  <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all" style={{ color: 'var(--color-accent)' }}>
                    Read more <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
