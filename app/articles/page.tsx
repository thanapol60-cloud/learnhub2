import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/db'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ContactBand } from '@/components/contact-band'
import { PageIntro } from '@/components/breadcrumb'
import { EmptyState } from '@/components/ui'
import { ARTICLE_CATEGORIES, ArticleCategory, formatThaiDate } from '@/lib/portfolio'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'บทความ',
  description: 'บทความเรื่องการเรียน การวัดระดับ และการจัดอบรม จากทีมวิทยากร LearnHub',
}

export default async function ArticlesPage() {
  const articles = await prisma.article.findMany({
    where: { published: true },
    orderBy: { publishedAt: 'desc' },
    select: { id: true, title: true, excerpt: true, category: true, publishedAt: true, imageUrl: true },
  })
  const [first, ...rest] = articles

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <PageIntro
        crumbs={[{ label: 'บทความ' }]}
        eyebrow="Articles"
        title="บทความ"
        description="เรื่องที่เราเรียนรู้จากการสอนและการวัดระดับผู้เรียน เขียนให้ผู้เรียนและผู้จัดอบรมนำไปใช้ได้จริง"
      />
      <main className="container-page py-10">
        {!first ? (
          <EmptyState title="ยังไม่มีบทความ" description="บทความใหม่จะแสดงที่นี่เมื่อเผยแพร่" />
        ) : (
          <>
            <Link href={`/articles/${first.id}`} className="card card-hover grid overflow-hidden md:grid-cols-2">
              {first.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={first.imageUrl} alt="" className="aspect-[3/2] h-full w-full object-cover" />
              )}
              <div className="flex flex-col justify-center p-6 sm:p-8">
              <p className="text-xs font-medium text-brand-700">
                บทความล่าสุด · {ARTICLE_CATEGORIES[first.category as ArticleCategory] ?? first.category}
              </p>
              <h2 className="mt-3 text-2xl font-semibold leading-snug text-slate-900">{first.title}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">{first.excerpt}</p>
              <p className="mt-5 text-xs text-slate-500">
                {formatThaiDate(first.publishedAt)} · <span className="font-medium text-brand-700">อ่านต่อ →</span>
              </p>
              </div>
            </Link>

            {rest.length > 0 && (
              <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((a) => (
                  <li key={a.id}>
                    <Link href={`/articles/${a.id}`} className="card card-hover flex h-full flex-col overflow-hidden">
                      {a.imageUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={a.imageUrl} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" />
                      )}
                      <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-medium text-brand-700">
                        {ARTICLE_CATEGORIES[a.category as ArticleCategory] ?? a.category}
                      </p>
                      <h2 className="mt-2 text-lg font-semibold leading-snug text-slate-900">{a.title}</h2>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{a.excerpt}</p>
                      <p className="mt-auto pt-4 text-xs text-slate-500">{formatThaiDate(a.publishedAt)}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </main>
      <ContactBand />
      <SiteFooter />
    </div>
  )
}
