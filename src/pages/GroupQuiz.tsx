import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Page } from '../components/Page.tsx'
import { SpeakerButton } from '../components/SpeakerButton.tsx'
import { TopBar } from '../components/TopBar.tsx'
import { getWord, wordsInGroup } from '../data/words.ts'
import { hasIllustration } from '../lib/illustration.ts'
import { markStudied, todayKeyPublic } from '../lib/progress.ts'
import { buildDaily, type ReviewQuestion } from '../lib/review.ts'
import { useTitle } from '../lib/useTitle.ts'
import { Scene } from '../scenes/Scene.tsx'

export function GroupQuiz({ group }: { group: number }) {
  const words = wordsInGroup(group)
  const [questions] = useState<ReviewQuestion[]>(() => buildDaily(`${todayKeyPublic()}-group-${group}`, words, words.length))
  useTitle(`第${group}组 · 练一练`)
  return <GroupQuizScreen group={group} questions={questions} />
}

function GroupQuizScreen({ group, questions }: { group: number; questions: ReviewQuestion[] }) {
  const navigate = useNavigate()
  const feedbackRef = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [correctIds, setCorrectIds] = useState<string[]>([])
  const [finished, setFinished] = useState(false)
  const question = questions[index]
  const word = question ? getWord(question.wordId) : undefined

  useEffect(() => {
    if (picked) feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [picked, index])

  if (!question || !word) {
    return (
      <Page className="pt-8">
        <p className="text-[18px]">这一组还没有词。</p>
      </Page>
    )
  }

  const correctKey = `${question.wordId}:${question.exampleId}`
  const showScene = hasIllustration(word)

  function choose(key: string) {
    if (picked) return
    setPicked(key)
    if (key === correctKey) setCorrectIds((ids) => (ids.includes(question.wordId) ? ids : [...ids, question.wordId]))
  }

  function next() {
    if (finished) return
    if (index + 1 >= questions.length) {
      setFinished(true)
      const learnedNow = picked === correctKey && !correctIds.includes(question.wordId) ? [...correctIds, question.wordId] : correctIds
      markStudied(learnedNow)
      navigate('/progress', {
        state: { score: learnedNow.length, total: questions.length },
      })
      return
    }
    setIndex((value) => value + 1)
    setPicked(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Page className={picked ? 'pb-32' : 'pb-10'}>
        <TopBar backTo={`/c/wordbook?group=${group}`} backLabel={`第${group}组`} title="练这一组" />
        <p className="mt-3 text-[17px] font-medium text-clay-deep">
          第 {index + 1} / {questions.length} 题
        </p>
        <div className="mt-2 flex gap-2" aria-hidden="true">
          {questions.map((item, itemIndex) => (
            <span
              key={`${item.wordId}-${item.exampleId}`}
              className={`h-2.5 flex-1 rounded-full ${itemIndex < index ? 'bg-sage' : itemIndex === index ? 'bg-clay' : 'bg-line'}`}
            />
          ))}
        </div>
        <p className="mt-4 text-[18px] leading-8">
          {showScene ? '看这句英语，选出它对应的那幅画。这一组的词都在这里。' : '看这句英语，选出它对应的中文意思。'}
        </p>
        <div className="mt-3 flex items-start justify-between gap-3 rounded-[24px] bg-card p-4 ring-1 ring-line">
          <p className="text-[22px] font-semibold leading-8" lang="en">
            {question.sentence}
          </p>
          <SpeakerButton text={question.sentence} />
        </div>
        <div className="mt-4 grid gap-3">
          {question.options.map((option) => {
            const key = `${option.wordId}:${option.variant}`
            const optionWord = getWord(option.wordId)
            const isCorrect = key === correctKey
            const isPicked = picked === key
            let ring = 'ring-line'
            if (picked && isCorrect) ring = 'ring-sage'
            else if (isPicked) ring = 'ring-danger'
            const label = isCorrect ? question.zh : (optionWord?.cardZh ?? (showScene ? '画面' : '中文意思'))
            return (
              <button
                key={key}
                type="button"
                className={`tap overflow-hidden rounded-[24px] bg-card text-left ring-4 ${ring}`}
                aria-label={label}
                onClick={() => choose(key)}
              >
                {showScene ? (
                  <Scene wordId={option.wordId} variant={option.variant} />
                ) : (
                  <p className="px-4 py-4 text-[20px] font-semibold leading-8">{label}</p>
                )}
                {picked && isCorrect ? (
                  <div className="bg-sage-soft px-4 py-2 text-[17px] font-medium text-sage">
                    {showScene ? '这句的画面' : '这句的意思'}
                  </div>
                ) : null}
                {picked && isPicked && !isCorrect ? (
                  <div className="bg-danger-soft px-4 py-2 text-[17px] font-medium text-danger">
                    {showScene ? '不是这幅' : '不是这个意思'}
                  </div>
                ) : null}
              </button>
            )
          })}
        </div>
        {picked ? (
          <motion.section
            ref={feedbackRef}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            aria-live="polite"
            className="mt-4 rounded-[24px] bg-card p-4 ring-1 ring-line"
          >
            <p className={`text-[20px] font-semibold ${picked === correctKey ? 'text-sage' : 'text-danger'}`}>
              {picked === correctKey ? '对了。' : '再看一次。'}
            </p>
            {showScene ? (
              <>
                <p className="mt-2 text-[17px] font-medium text-clay-deep">核心画面还是这一幅</p>
                <div className="mt-2 overflow-hidden rounded-2xl">
                  <Scene wordId={word.id} variant="core" />
                </div>
                <p className="mt-3 text-[18px] leading-8">{word.pictureZh}</p>
              </>
            ) : (
              <p className="mt-3 text-[18px] leading-8">{word.cardZh}</p>
            )}
            <p className="mt-2 text-[18px] leading-8 text-muted">{question.zh}</p>
          </motion.section>
        ) : null}
      </Page>
      {picked ? (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper/95 backdrop-blur-md">
          <div className="mx-auto w-full max-w-3xl px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              className="tap flex h-14 w-full items-center justify-center rounded-2xl bg-clay-deep text-[18px] font-semibold text-white"
              onClick={next}
            >
              {index + 1 === questions.length ? '完成，看进度' : '下一题'}
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}
