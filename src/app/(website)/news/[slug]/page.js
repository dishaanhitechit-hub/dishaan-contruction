import prisma from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, User } from 'lucide-react'
import { format } from 'date-fns'


export default async function ArticlePage({ params }) {
  const { slug } = await params
  const article = await prisma.article.findUnique({
    where: { slug },
    include: { author: { select: { name: true } } }
  })

  if (!article || article.status !== 'published') notFound()

  return (
    <>
      <section className="relative pt-32 pb-20 bg-[var(--color-primary,#2D2D2D)]">
        <div className="relative mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
          <Link href="/news" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> All Articles
          </Link>
          {article.category && <div className="text-sm mb-3" style={{ color: 'var(--color-accent)' }}>{article.category}</div>}
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4 max-w-3xl" style={{ fontFamily: 'var(--font-heading)' }}>
            {article.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-white/60">
            {article.author && <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{article.author.name}</span>}
            {article.publishedAt && <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{format(new Date(article.publishedAt), 'MMMM d, yyyy')}</span>}
          </div>
        </div>
      </section>

      <section className="py-[var(--section-spacing,96px)]" style={{ background: 'var(--color-background)' }}>
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          {article.coverImage && (
            <div className="aspect-[16/9] mb-10 overflow-hidden" style={{ borderRadius: 'var(--radius-base)' }}>
              <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover" />
            </div>
          )}
          <div className="prose prose-gray max-w-none" style={{ color: 'var(--color-body-text)' }} dangerouslySetInnerHTML={{ __html: article.content || '' }} />
        </div>
      </section>
    </>
  )
}
