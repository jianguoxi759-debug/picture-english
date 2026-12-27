import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Page } from '../components/Page.tsx'
import { SpeakerButton } from '../components/SpeakerButton.tsx'
import { TopBar } from '../components/TopBar.tsx'
import { getCategory, getWord, type Word } from '../data/words.ts'
import { hasIllustration, isSentenceEntry } from '../lib/illustration.ts'
import { useTitle } from '../lib/useTitle.ts'
import { Scene } from '../scenes/Scene.tsx'

function speakHeadword(word: Word): string {
  if (word.pos === 'sentence' && word.en.includes('...')) {
    return word.examples[0]?.en ?? word.en.replaceAll('...', ' ').replace(/\s+/g, ' ').trim()
  }
  return word.en
}

export function WordPage() {
  const { wordId = '' } = useParams()
  const word = getWord(wordId)
  const category = word ? getCategory(word.category) : undefined
  const showScene = word ? hasIllustration(word) : false
  const sentenceEntry = word ? isSentenceEntry(word) : false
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

  return (
    <>
      <Page className="pb-32">
        <TopBar
          backTo={word.group ? `/c/wordbook?group=${word.group}` : `/c/${category.id}`}
          backLabel={word.group ? `第${word.group}组` : category.zh}
          title={showScene ? '核心画面' : sentenceEntry ? '句子' : '词卡'}
        />
        <div className="mt-3 flex items-start justify-between gap-3">
          <h2 className="text-[40px] font-semibold leading-tight tracking-tight" lang="en">
            {word.en}
          </h2>
          <SpeakerButton text={speakHeadword(word)} />
        </div>
        {word.ipa ? (
          <p className="mt-1 text-[18px] leading-7 text-muted" lang="en">
            {word.ipa}
          </p>
        ) : null}
        {showScene ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="mt-3 overflow-hidden rounded-[28px] shadow-[0_12px_32px_rgba(80,48,16,0.08)] ring-1 ring-line"
          >
            <Scene wordId={word.id} variant="core" />
          </motion.div>
        ) : null}
        <p className="mt-4 text-[19px] leading-8">{word.pictureZh}</p>
        {word.focus ? <p className="mt-2 text-[17px] font-medium text-clay-deep">★ 重点</p> : null}
        {word.note ? (
          <section className="mt-4 rounded-[24px] bg-card p-4 ring-1 ring-line">
            <h3 className="text-[18px] font-semibold">小提醒</h3>
            <p className="mt-2 text-[17px] leading-7 text-muted">{word.note}</p>
          </section>
        ) : null}

        <h3 className="mt-8 text-[20px] font-semibold">例句</h3>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {word.examples.map((example, index) => (
            <motion.article
              key={example.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * index, duration: 0.35 }}
              className="rounded-[24px] bg-card p-4 ring-1 ring-line"
            >
              <div className="flex items-start justify-between gap-3">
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
