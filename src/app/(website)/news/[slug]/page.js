import prisma from '@/lib/db'
import { notFound } from 'next/navigation'
import { Calendar, User } from 'lucide-react'
import { format } from 'date-fns'
import PageHero from '@/components/website/PageHero'
import AnimatedSection from '@/components/website/AnimatedSection'

export const dynamic = 'force-dynamic'

export default async function ArticlePage({ params }) {
  const { slug } = await params
  const article = await prisma.article.findUnique({
    where: { slug },
    include: { author: { select: { name: true } } }
  })

  if (!article || article.status !== 'published') notFound()

  return (
    <>
      <PageHero
        title={article.title}
        description={article.category || undefined}
        backLink="/news"
        backLabel="All Articles"
      >
        <div className="flex items-center gap-4 text-sm text-white/50">
          {article.author && <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{article.author.name}</span>}
          {article.publishedAt && <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{format(new Date(article.publishedAt), 'MMMM d, yyyy')}</span>}
        </div>
      </PageHero>

      <section className="py-[var(--section-spacing,100px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          {article.coverImage && (
            <AnimatedSection variant="imageReveal" className="aspect-[16/9] mb-10 overflow-hidden" style={{ borderRadius: 'var(--radius-base, 4px)' }}>
              <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover" />
            </AnimatedSection>
          )}
          <AnimatedSection variant="fadeUp">
            <div className="prose prose-gray max-w-none" style={{ color: 'var(--color-body-text, #212529)', fontFamily: 'var(--font-body)' }} dangerouslySetInnerHTML={{ __html: article.content || '' }} />
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
