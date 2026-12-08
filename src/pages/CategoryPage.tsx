import { Link, useParams } from 'react-router-dom'
import { Page } from '../components/Page.tsx'
import { TopBar } from '../components/TopBar.tsx'
import { Scene } from '../scenes/Scene.tsx'
import { getCategory, isCategoryId, learnedIn, wordsIn } from '../data/words.ts'
import { useProgress } from '../lib/progress.ts'
import { useTitle } from '../lib/useTitle.ts'

export function CategoryPage() {
  const { categoryId = '' } = useParams()
  const progress = useProgress()
  const category = isCategoryId(categoryId) ? getCategory(categoryId) : undefined
  useTitle(category ? `${category.zh} · 画面英语` : '画面英语')

  if (!category) {
    return (
      <Page className="pt-8">
        <p className="text-[18px] leading-8">没有这一类。</p>
        <Link to="/" className="mt-4 inline-flex h-12 items-center text-[18px] font-medium text-clay-deep">
          回首页
        </Link>
      </Page>
    )
  }

  const list = wordsIn(category.id)
  const learned = learnedIn(category.id, progress.learned)

  return (
    <Page className="pb-12">
      <TopBar backTo="/" backLabel="首页" title={category.zh} />
      <p className="mt-3 text-[18px] leading-8 text-muted">{category.blurb}</p>
      <p className="mt-1 text-[18px] font-medium text-clay-deep">
        {learned}/{list.length} 学过
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {list.map((word) => (
          <Link
            key={word.id}
            to={`/w/${word.id}`}
            className="tap rounded-[24px] bg-card p-3 shadow-[0_8px_22px_rgba(80,48,16,0.05)] ring-1 ring-line"
          >
            <div className="overflow-hidden rounded-2xl">
              <Scene wordId={word.id} variant="core" />
            </div>
            <div className="mt-2 text-[22px] font-semibold" lang="en">
              {word.en}
            </div>
            <p className="text-[17px] leading-6 text-muted">{word.cardZh}</p>
          </Link>
        ))}
      </div>
    </Page>
  )
}
