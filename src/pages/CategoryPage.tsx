import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Page } from '../components/Page.tsx'
import { TopBar } from '../components/TopBar.tsx'
import { Scene } from '../scenes/Scene.tsx'
import { getCategory, isCategoryId, learnedIn, wordsIn } from '../data/words.ts'
import type { Word } from '../data/words.ts'
import { useProgress } from '../lib/progress.ts'
import { useTitle } from '../lib/useTitle.ts'

export function CategoryPage() {
  const { categoryId = '' } = useParams()
  const progress = useProgress()
  const category = isCategoryId(categoryId) ? getCategory(categoryId) : undefined
  const [onlyFocus, setOnlyFocus] = useState(false)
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
  const focusWords = list.filter((word) => word.focus)
  const shown = onlyFocus ? focusWords : list

  return (
    <Page className="pb-12">
      <TopBar backTo="/" backLabel="首页" title={category.zh} />
      <p className="mt-3 text-[18px] leading-8 text-muted">{category.blurb}</p>
      <p className="mt-1 text-[18px] font-medium text-clay-deep">
        {learned}/{list.length} 学过
      </p>
      {focusWords.length > 0 ? (
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            className={`tap h-12 rounded-full px-4 text-[17px] font-medium ring-1 ${onlyFocus ? 'bg-card text-ink ring-line' : 'bg-clay-deep text-white ring-clay-deep'}`}
            onClick={() => setOnlyFocus(false)}
          >
            全部
          </button>
          <button
            type="button"
            className={`tap h-12 rounded-full px-4 text-[17px] font-medium ring-1 ${onlyFocus ? 'bg-clay-deep text-white ring-clay-deep' : 'bg-card text-ink ring-line'}`}
            onClick={() => setOnlyFocus(true)}
          >
            重点 {focusWords.length}
          </button>
        </div>
      ) : null}
      {focusWords.length > 0 && !onlyFocus ? (
        <section className="mt-4">
          <h2 className="text-[20px] font-semibold">重点</h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {focusWords.map((word) => (
              <WordCard key={word.id} word={word} />
            ))}
          </div>
        </section>
      ) : null}
      <div className="mt-4 grid grid-cols-2 gap-3">
        {shown.map((word) => (
          <WordCard key={word.id} word={word} />
        ))}
      </div>
    </Page>
  )
}

function WordCard({ word }: { word: Word }) {
  return (
    <Link
      to={`/w/${word.id}`}
      className="tap rounded-[24px] bg-card p-3 shadow-[0_8px_22px_rgba(80,48,16,0.05)] ring-1 ring-line"
    >
      <div className="overflow-hidden rounded-2xl">
        <Scene wordId={word.id} variant="core" />
      </div>
      <div className="mt-2 text-[22px] font-semibold" lang="en">
        {word.en}
      </div>
      {word.focus ? <p className="text-[15px] font-medium text-clay-deep">★ 重点</p> : null}
      <p className="text-[17px] leading-6 text-muted">{word.cardZh}</p>
    </Link>
  )
}
