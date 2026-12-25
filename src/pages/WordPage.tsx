import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Page } from '../components/Page.tsx'
import { SpeakerButton } from '../components/SpeakerButton.tsx'
import { TopBar } from '../components/TopBar.tsx'
import { getCategory, getWord } from '../data/words.ts'
import { CUSTOM_GROUP, CUSTOM_GROUP_ZH, deleteCustomWord, isCustomWordId, useCustomWords } from '../lib/customWords.ts'
import { useTitle } from '../lib/useTitle.ts'
import { Scene } from '../scenes/Scene.tsx'

export function WordPage() {
  const { wordId = '' } = useParams()
  const navigate = useNavigate()
  useCustomWords()
  const word = getWord(wordId)
  const category = word ? getCategory(word.category) : undefined
  useTitle(word ? `${word.en} · 画面英语` : '画面英语')

  if (!word || !category) {
    return (
      <Page className="pt-8">
        <p className="text-[18px]">没有这个词。</p>
        <Link to="/" className="mt-4 inline-flex h-12 items-center text-[18px] font-medium text-clay-deep">
          回首页
        </Link>
      </Page>
    )
  }

  const custom = isCustomWordId(word.id)
  const groupLabel = word.group === CUSTOM_GROUP ? CUSTOM_GROUP_ZH : word.group ? `第${word.group}组` : category.zh

  return (
    <>
      <Page className="pb-32">
        <TopBar
          backTo={word.group ? `/c/wordbook?group=${word.group}` : `/c/${category.id}`}
          backLabel={groupLabel}
          title="核心画面"
        />
        <div className="mt-3 flex items-start justify-between gap-3">
          <h2 className="text-[40px] font-semibold leading-tight tracking-tight" lang="en">
            {word.en}
          </h2>
          <SpeakerButton text={word.en} />
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mt-3 overflow-hidden rounded-[28px] shadow-[0_12px_32px_rgba(80,48,16,0.08)] ring-1 ring-line"
        >
          <Scene wordId={word.id} variant="core" />
        </motion.div>
        <p className="mt-4 text-[19px] leading-8">{word.pictureZh}</p>
        {word.focus ? <p className="mt-2 text-[17px] font-medium text-clay-deep">★ 重点</p> : null}
        {word.note ? (
          <section className="mt-4 rounded-[24px] bg-card p-4 ring-1 ring-line">
            <h3 className="text-[18px] font-semibold">小提醒</h3>
            <p className="mt-2 text-[17px] leading-7 text-muted">{word.note}</p>
          </section>
        ) : null}
        {custom ? (
          <button
            type="button"
            className="tap mt-4 flex h-12 w-full items-center justify-center rounded-2xl bg-danger-soft text-[17px] font-medium text-danger"
            onClick={() => {
              deleteCustomWord(word.id)
              navigate(`/c/wordbook?group=${CUSTOM_GROUP}`)
            }}
          >
            删除这个词
          </button>
        ) : null}

        <h3 className="mt-8 text-[20px] font-semibold">同一幅画的变化</h3>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {word.examples.map((example, index) => (
            <motion.article
              key={example.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * index, duration: 0.35 }}
              className="rounded-[24px] bg-card p-4 ring-1 ring-line"
            >
              <div className="overflow-hidden rounded-2xl">
                <Scene wordId={word.id} variant={example.id} />
              </div>
              <div className="mt-3 flex items-start justify-between gap-3">
                <p className="text-[20px] font-semibold leading-8" lang="en">
                  {example.en}
                </p>
                <SpeakerButton text={example.en} />
              </div>
              <p className="mt-2 text-[18px] leading-8 text-muted">{example.zh}</p>
            </motion.article>
          ))}
        </div>
      </Page>
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper/95 backdrop-blur-md">
        <div className="mx-auto w-full max-w-3xl px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <Link
            to={`/w/${word.id}/quiz`}
            className="tap flex h-14 items-center justify-center rounded-2xl bg-clay-deep text-[18px] font-semibold text-white"
          >
            练一练
          </Link>
        </div>
      </div>
    </>
  )
}
