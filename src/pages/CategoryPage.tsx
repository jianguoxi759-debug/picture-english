import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Page } from '../components/Page.tsx'
import { TopBar } from '../components/TopBar.tsx'
import { Scene } from '../scenes/Scene.tsx'
import { getCategory, isCategoryId, lastWordbookGroup, learnedIn, weeklyExisting, wordbookGroups, wordsIn, wordsInGroup } from '../data/words.ts'
import type { Word } from '../data/words.ts'
import { useProgress } from '../lib/progress.ts'
import { hasIllustration } from '../lib/illustration.ts'
import { useTitle } from '../lib/useTitle.ts'
import { GroupQuiz } from './GroupQuiz.tsx'

export function CategoryPage() {
  const { categoryId = '' } = useParams()
  const [params] = useSearchParams()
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

  if (category.id === 'wordbook') {
    const group = Number(params.get('group') || '')
    const quiz = params.get('quiz') === '1'
    if (quiz && group >= 1 && group <= lastWordbookGroup) return <GroupQuiz group={group} />
    return <WordbookPage group={group >= 1 && group <= lastWordbookGroup ? group : 0} onlyFocus={onlyFocus} setOnlyFocus={setOnlyFocus} learned={progress.learned} />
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
          <WordCard key={word.id} word={word} />
        ))}
      </div>
    </Page>
  )
}

function WordbookPage({
  group,
  onlyFocus,
  setOnlyFocus,
  learned,
}: {
  group: number
  onlyFocus: boolean
  setOnlyFocus: (value: boolean) => void
  learned: string[]
}) {
  const all = wordsIn('wordbook')
  const list = group ? wordsInGroup(group) : all
  const focusWords = list.filter((word) => word.focus)
  const shown = onlyFocus ? focusWords : list
  const learnedCount = list.filter((word) => learned.includes(word.id)).length
  const groupMeta = wordbookGroups.find((item) => item.id === group)
  const title = group ? `第${group}组` : '我的单词本'
  const existingLinks = weeklyExisting.filter((item) => item.group === group)
  const weekly = group >= 11

  return (
    <Page className="pb-12">
      <TopBar backTo={group || onlyFocus ? '/c/wordbook' : '/'} backLabel={group || onlyFocus ? '我的单词本' : '首页'} title={title} />
      {weekly && groupMeta ? <p className="mt-3 text-[22px] font-semibold leading-8">{groupMeta.zh}</p> : null}
      <p className="mt-3 text-[18px] leading-8 text-muted">
        {group
          ? weekly
            ? '这一组是本周复习。可以先看词，再练这一组。'
            : '这一组是笔记本上的一页。可以先看词，再练这一组。'
          : '按笔记本分组，后面三组是每周复习。'}
      </p>
      <p className="mt-1 text-[18px] font-medium text-clay-deep">
        {learnedCount}/{list.length} 学过
      </p>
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
      {group ? (
        <Link
          to={`/c/wordbook?group=${group}&quiz=1`}
          className="tap mt-3 flex h-14 items-center justify-center rounded-2xl bg-clay-deep text-[18px] font-semibold text-white"
        >
          练这一组
        </Link>
      ) : null}
      {!group && !onlyFocus ? (
        <div className="mt-4 grid gap-3">
          {wordbookGroups.map((item) => {
            const groupWords = wordsInGroup(item.id)
            const done = groupWords.filter((word) => learned.includes(word.id)).length
            const preview = groupWords.find((word) => hasIllustration(word)) ?? groupWords[0]
            return (
              <Link
                key={item.id}
                to={`/c/wordbook?group=${item.id}`}
                className="tap flex items-center gap-3 rounded-[24px] bg-card p-3 ring-1 ring-line"
              >
                <div className="w-28 shrink-0 overflow-hidden rounded-2xl">
                  {preview && hasIllustration(preview) ? <Scene wordId={preview.id} variant="core" /> : null}
                </div>
                <div>
                  <div className="text-[22px] font-semibold">{item.zh}</div>
                  <p className="text-[17px] leading-6 text-muted">{item.hint}</p>
                  <p className="text-[17px] font-medium text-clay-deep">
                    {groupWords.length} 个词 · {done}/{groupWords.length} 学过
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {shown.map((word) => (
              <WordCard key={word.id} word={word} />
            ))}
          </div>
          {group && existingLinks.length > 0 && !onlyFocus ? (
            <section className="mt-6 rounded-[24px] bg-card p-4 ring-1 ring-line">
              <h2 className="text-[18px] font-semibold">本周已在词库</h2>
              <p className="mt-2 text-[17px] leading-7 text-muted">这些词以前已经收过，这里只做链接，不再重复建词条。</p>
              <div className="mt-3 grid gap-2">
                {existingLinks.map((item) => (
                  <Link
                    key={item.id}
                    to={`/w/${item.id}`}
                    className="tap flex items-center justify-between gap-3 rounded-2xl bg-paper px-3 py-3 ring-1 ring-line"
                  >
                    <span>
                      <span className="text-[18px] font-semibold" lang="en">
                        {item.en}
                      </span>
                      <span className="mt-1 block text-[16px] text-muted">{item.zh}</span>
                    </span>
                    <span className="text-[16px] font-medium text-clay-deep">{item.where}</span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </>
      )}
    </Page>
  )
}

function WordCard({ word }: { word: Word }) {
  const showScene = hasIllustration(word)
  return (
    <Link
      to={`/w/${word.id}`}
      className="tap rounded-[24px] bg-card p-3 shadow-[0_8px_22px_rgba(80,48,16,0.05)] ring-1 ring-line"
    >
      {showScene ? (
        <div className="overflow-hidden rounded-2xl">
          <Scene wordId={word.id} variant="core" />
        </div>
      ) : null}
      <div className={`${showScene ? 'mt-2 ' : ''}text-[22px] font-semibold`} lang="en">
        {word.en}
      </div>
      {word.focus ? <p className="text-[15px] font-medium text-clay-deep">★ 重点</p> : null}
      <p className="text-[17px] leading-6 text-muted">{word.cardZh}</p>
    </Link>
  )
}
