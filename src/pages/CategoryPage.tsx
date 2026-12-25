import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Page } from '../components/Page.tsx'
import { TopBar } from '../components/TopBar.tsx'
import { Scene } from '../scenes/Scene.tsx'
import { getCategory, isCategoryId, learnedIn, wordbookGroups, wordsIn, wordsInGroup } from '../data/words.ts'
import type { Word } from '../data/words.ts'
import { CUSTOM_GROUP, CUSTOM_GROUP_ZH, deleteCustomWord, isCustomWordId, useCustomWords } from '../lib/customWords.ts'
import { useProgress } from '../lib/progress.ts'
import { useTitle } from '../lib/useTitle.ts'
import { GroupQuiz } from './GroupQuiz.tsx'

function isWordbookGroup(group: number): boolean {
  return (group >= 1 && group <= 10) || group === CUSTOM_GROUP
}

export function CategoryPage() {
  const { categoryId = '' } = useParams()
  const [params] = useSearchParams()
  const progress = useProgress()
  useCustomWords()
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
    if (quiz && isWordbookGroup(group)) return <GroupQuiz group={group} />
    return (
      <WordbookPage
        group={isWordbookGroup(group) ? group : 0}
        onlyFocus={onlyFocus}
        setOnlyFocus={setOnlyFocus}
        learned={progress.learned}
      />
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
  const customWords = useCustomWords()
  const all = wordsIn('wordbook')
  const list = group ? wordsInGroup(group) : all
  const focusWords = list.filter((word) => word.focus)
  const shown = onlyFocus ? focusWords : list
  const learnedCount = list.filter((word) => learned.includes(word.id)).length
  const title = group === CUSTOM_GROUP ? CUSTOM_GROUP_ZH : group ? `第${group}组` : '我的单词本'
  const customDone = customWords.filter((word) => learned.includes(word.id)).length

  return (
    <Page className="pb-12">
      <TopBar backTo={group || onlyFocus ? '/c/wordbook' : '/'} backLabel={group || onlyFocus ? '我的单词本' : '首页'} title={title} />
      {!group ? (
        <Link
          to="/c/wordbook/add"
          className="tap mt-3 flex h-14 items-center justify-center rounded-2xl bg-clay-deep text-[18px] font-semibold text-white"
        >
          批量添加单词
        </Link>
      ) : null}
      <p className="mt-3 text-[18px] leading-8 text-muted">
        {group === CUSTOM_GROUP
          ? '这些是你自己粘贴进来的词。可以点进去看，也可以删掉。'
          : group
            ? '这一组是笔记本上的一页。可以先看词，再练这一组。'
            : '按笔记本分成十组，一天看一组。'}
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
      {group && list.length > 0 ? (
        <Link
          to={`/c/wordbook?group=${group}&quiz=1`}
          className="tap mt-3 flex h-14 items-center justify-center rounded-2xl bg-clay-deep text-[18px] font-semibold text-white"
        >
          练这一组
        </Link>
      ) : null}
      {!group && !onlyFocus ? (
        <div className="mt-4 grid gap-3">
          {customWords.length > 0 ? (
            <Link
              to={`/c/wordbook?group=${CUSTOM_GROUP}`}
              className="tap flex items-center gap-3 rounded-[24px] bg-card p-3 ring-1 ring-line"
            >
              <div className="w-28 shrink-0 overflow-hidden rounded-2xl">
                <Scene wordId={customWords[0].id} variant="core" />
              </div>
              <div>
                <div className="text-[22px] font-semibold">{CUSTOM_GROUP_ZH}</div>
                <p className="text-[17px] leading-6 text-muted">自己粘贴进来的词</p>
                <p className="text-[17px] font-medium text-clay-deep">
                  {customWords.length} 个词 · {customDone}/{customWords.length} 学过
                </p>
              </div>
            </Link>
          ) : null}
          {wordbookGroups.map((item) => {
            const groupWords = wordsInGroup(item.id)
            const done = groupWords.filter((word) => learned.includes(word.id)).length
            const preview = groupWords[0]
            return (
              <Link
                key={item.id}
                to={`/c/wordbook?group=${item.id}`}
                className="tap flex items-center gap-3 rounded-[24px] bg-card p-3 ring-1 ring-line"
              >
                <div className="w-28 shrink-0 overflow-hidden rounded-2xl">
                  {preview ? <Scene wordId={preview.id} variant="core" /> : null}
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
      ) : shown.length === 0 ? (
        <p className="mt-4 text-[18px] leading-8">{group === CUSTOM_GROUP ? '还没有自己添加的词。' : '这一组没有词。'}</p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3">
          {shown.map((word) => (
            <WordCard key={word.id} word={word} onDelete={isCustomWordId(word.id) ? () => deleteCustomWord(word.id) : undefined} />
          ))}
        </div>
      )}
    </Page>
  )
}

function WordCard({ word, onDelete }: { word: Word; onDelete?: () => void }) {
  const body = (
    <>
      <div className="overflow-hidden rounded-2xl">
        <Scene wordId={word.id} variant="core" />
      </div>
      <div className="mt-2 text-[22px] font-semibold" lang="en">
        {word.en}
      </div>
      {word.focus ? <p className="text-[15px] font-medium text-clay-deep">★ 重点</p> : null}
      <p className="text-[17px] leading-6 text-muted">{word.cardZh}</p>
    </>
  )

  if (!onDelete) {
    return (
      <Link
        to={`/w/${word.id}`}
        className="tap rounded-[24px] bg-card p-3 shadow-[0_8px_22px_rgba(80,48,16,0.05)] ring-1 ring-line"
      >
        {body}
      </Link>
    )
  }

  return (
    <div className="rounded-[24px] bg-card p-3 shadow-[0_8px_22px_rgba(80,48,16,0.05)] ring-1 ring-line">
      <Link to={`/w/${word.id}`} className="tap block">
        {body}
      </Link>
      <button
        type="button"
        className="tap mt-2 flex h-12 w-full items-center justify-center rounded-2xl bg-danger-soft text-[17px] font-medium text-danger"
        onClick={onDelete}
      >
        删除
      </button>
    </div>
  )
}
