import { Link } from 'react-router-dom'
import { Mark } from '../components/Mark.tsx'
import { Page } from '../components/Page.tsx'
import { Scene } from '../scenes/Scene.tsx'
import { categories, wordsIn } from '../data/words.ts'
import { useProgress } from '../lib/progress.ts'
import { useTitle } from '../lib/useTitle.ts'

export function HomePage() {
  const progress = useProgress()
  useTitle('画面英语')

  return (
    <Page className="pt-[max(1rem,env(safe-area-inset-top))] pb-12">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Mark />
          <div className="text-[22px] font-semibold tracking-tight">画面英语</div>
        </div>
        <Link
          to="/progress"
          className="tap flex h-12 items-center rounded-full bg-card px-4 text-[17px] font-medium ring-1 ring-line"
        >
          连续 {progress.streak} 天
        </Link>
      </header>

      <h1 className="mt-8 border-l-4 border-clay pl-4 text-[26px] font-semibold leading-snug">
        别背中文意思，记住母语者脑中的画面
      </h1>
      <p className="mt-4 text-[18px] leading-8 text-muted">
        一个词只记一幅核心画面。每个意思，都是这幅画的变化。
      </p>

      <div className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/c/${category.id}`}
            className="tap flex items-center gap-3 rounded-[28px] bg-card p-3 shadow-[0_10px_28px_rgba(80,48,16,0.06)] ring-1 ring-line md:flex-col md:items-stretch md:p-4"
          >
            <div className="w-32 shrink-0 overflow-hidden rounded-2xl md:w-full">
              <Scene wordId={category.previewWordId} variant="core" />
            </div>
            <div className="min-w-0">
              <div className="text-[24px] font-semibold leading-tight">{category.zh}</div>
              <div className="text-[17px] text-muted" lang="en">
                {category.en}
              </div>
              <p className="mt-1 text-[18px] leading-7">{category.blurb}</p>
              <p className="mt-1 text-[17px] font-medium text-clay-deep">{wordsIn(category.id).length} 个词</p>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-8 text-[17px] leading-7 text-muted">
        在 iPhone 或 iPad 上，用浏览器的「添加到主屏幕」，画面英语会像一个小 App 一样打开。
      </p>
    </Page>
  )
}
