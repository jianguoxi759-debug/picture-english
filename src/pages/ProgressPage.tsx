import { Link, useLocation } from 'react-router-dom'
import { Page } from '../components/Page.tsx'
import { TopBar } from '../components/TopBar.tsx'
import { getWord } from '../data/words.ts'
import { hasIllustration } from '../lib/illustration.ts'
import { useProgress } from '../lib/progress.ts'
import { useTitle } from '../lib/useTitle.ts'
import { Scene } from '../scenes/Scene.tsx'

type FinishState = {
  wordId?: string
  score?: number
  total?: number
  daily?: boolean
}

export function ProgressPage() {
  const progress = useProgress()
  const location = useLocation()
  const finish = (location.state ?? null) as FinishState | null
  const finishedWord = finish?.wordId ? getWord(finish.wordId) : undefined
  useTitle('学习进度 · 画面英语')

  const learned = progress.learned
    .map((id) => getWord(id))
    .filter((word): word is NonNullable<typeof word> => Boolean(word))

  return (
    <Page className="pb-12">
      <TopBar backTo="/" backLabel="首页" title="学习进度" />
      <div className="mt-4 grid grid-cols-2 gap-3">
        <section className="rounded-[24px] bg-card p-4 ring-1 ring-line">
          <p className="text-[17px] text-muted">连续学习</p>
          <p className="mt-1 text-[48px] font-semibold leading-none text-clay-deep">
            {progress.streak}
            <span className="ml-1 text-[18px] font-medium text-ink">天</span>
          </p>
        </section>
        <section className="rounded-[24px] bg-card p-4 ring-1 ring-line">
          <p className="text-[17px] text-muted">已记住</p>
          <p className="mt-1 text-[48px] font-semibold leading-none">
            {learned.length}
            <span className="ml-1 text-[18px] font-medium">个词</span>
          </p>
        </section>
      </div>

      {finish?.daily && typeof finish.score === 'number' && typeof finish.total === 'number' ? (
        <p className="mt-4 rounded-2xl bg-gold px-4 py-3 text-[18px] leading-8">
          今天的 10 词复习答对 {finish.score} / {finish.total}。答对的词记入学过。
        </p>
      ) : null}
      {finishedWord && typeof finish?.score === 'number' && typeof finish.total === 'number' && !finish.daily ? (
        <p className="mt-4 rounded-2xl bg-gold px-4 py-3 text-[18px] leading-8">
          刚刚练完「{finishedWord.en}」，答对 {finish.score} / {finish.total}。
        </p>
      ) : null}

      {learned.length === 0 ? (
        <section className="mt-4 rounded-[24px] bg-card p-4 ring-1 ring-line">
          <div className="overflow-hidden rounded-2xl">
            <Scene wordId="over" variant="core" />
          </div>
          <p className="mt-3 text-[18px] leading-8">还没有记住的词。做一个练一练，今天就会算进连续学习。</p>
          <Link
            to="/"
            className="tap mt-4 flex h-14 items-center justify-center rounded-2xl bg-clay-deep text-[18px] font-semibold text-white"
          >
            去选一个词
          </Link>
        </section>
      ) : (
        <div className="mt-4 grid gap-3">
          {learned.map((word) => (
            <Link
              key={word.id}
              to={`/w/${word.id}`}
              className="tap flex items-center gap-3 rounded-[24px] bg-card p-3 ring-1 ring-line"
            >
              {hasIllustration(word) ? (
                <div className="w-28 shrink-0 overflow-hidden rounded-2xl">
                  <Scene wordId={word.id} variant="core" />
                </div>
              ) : null}
              <div>
                <div className="text-[22px] font-semibold" lang="en">
                  {word.en}
                </div>
                <p className="text-[17px] leading-6 text-muted">{word.cardZh}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </Page>
  )
}
