import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Breadcrumb } from '@/components/breadcrumb'
import { ArticleBody } from '@/lib/article-content'
import { ARTICLE_CATEGORIES, ArticleCategory, formatThaiDate } from '@/lib/portfolio'

export const dynamic = 'force-dynamic'

async function load(id: string) {
  return prisma.article.findFirst({ where: { id, published: true } })
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const article = await load(params.id)
  if (!article) return { title: 'ไม่พบบทความ' }
  return { title: `${article.title}`, description: article.excerpt }
}

export default async function ArticlePage({ params }: { params: { id: string } }) {
  const article = await load(params.id)
  if (!article) notFound()

  const others = await prisma.article.findMany({
    where: { published: true, id: { not: article.id } },
    orderBy: { publishedAt: 'desc' },
    take: 3,
    select: { id: true, title: true, publishedAt: true },
  })

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="container-page py-10">
        <article className="mx-auto max-w-3xl">
          <Breadcrumb items={[{ label: 'บทความ', href: '/articles' }, { label: article.title }]} />
          <p className="mt-8 text-sm font-medium text-brand-700">
            {ARTICLE_CATEGORIES[article.category as ArticleCategory] ?? article.category}
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 text-sm text-slate-500">เผยแพร่ {formatThaiDate(article.publishedAt)}</p>
          {article.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={article.imageUrl} alt="" className="mt-8 aspect-[3/2] w-full rounded-xl object-cover" />
          )}
          <p className="mt-6 border-l-4 border-brand-600 pl-4 text-lg leading-relaxed text-slate-700">
            {article.excerpt}
          </p>
          <div className="mt-8">
            <ArticleBody content={article.content} />
          </div>

          <div className="mt-12 card p-6 text-center">
            <p className="font-semibold text-slate-900">อยากรู้ว่าระดับของคุณอยู่ตรงไหน</p>
            <p className="mt-1 text-sm text-slate-600">ทำแบบประเมินฟรี ใช้เวลาประมาณ 10 นาที</p>
            <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/assessment" className="btn btn-primary">เริ่มทำแบบประเมิน</Link>
              <Link href="/contact" className="btn btn-secondary">ติดต่อเชิญวิทยากร</Link>
            </div>
          </div>

          {others.length > 0 && (
            <section className="mt-12">
              <h2 className="text-lg font-semibold text-slate-900">บทความอื่น</h2>
              <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                {others.map((o) => (
                  <li key={o.id}>
                    <Link href={`/articles/${o.id}`} className="flex items-baseline justify-between gap-4 py-4 hover:text-brand-800">
                      <span className="font-medium text-slate-800">{o.title}</span>
                      <span className="shrink-0 text-xs text-slate-500">{formatThaiDate(o.publishedAt)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
