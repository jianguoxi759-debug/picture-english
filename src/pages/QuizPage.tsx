import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Page } from '../components/Page.tsx'
import { SpeakerButton } from '../components/SpeakerButton.tsx'
import { TopBar } from '../components/TopBar.tsx'
import { getWord } from '../data/words.ts'
import type { Word } from '../data/words.ts'
import { hasIllustration } from '../lib/illustration.ts'
import { buildQuiz, type QuizQuestion } from '../lib/quiz.ts'
import { markLearned } from '../lib/progress.ts'
import { useTitle } from '../lib/useTitle.ts'
import { Scene } from '../scenes/Scene.tsx'

export function QuizPage() {
  const { wordId = '' } = useParams()
  const word = getWord(wordId)
  useTitle(word ? `练一练 · ${word.en}` : '练一练')

  if (!word) {
    return (
      <Page className="pt-8">
        <p className="text-[18px]">没有这个词。</p>
        <Link to="/" className="mt-4 inline-flex h-12 items-center text-[18px] font-medium text-clay-deep">
          回首页
        </Link>
      </Page>
    )
  }

  return <QuizScreen key={word.id} word={word} />
}

function QuizScreen({ word }: { word: Word }) {
  const navigate = useNavigate()
  const feedbackRef = useRef<HTMLElement>(null)
  const [questions] = useState<QuizQuestion[]>(() => buildQuiz(word))
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const question = questions[index]
  const example = word.examples.find((item) => item.id === question.exampleId)

  useEffect(() => {
    if (picked) feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [picked, index])

  function choose(optionId: string) {
    if (picked) return
    setPicked(optionId)
    if (optionId === question.exampleId) setScore((value) => value + 1)
  }

  function next() {
    if (finished) return
    if (index + 1 >= questions.length) {
      setFinished(true)
      markLearned(word.id)
      navigate('/progress', {
        state: { wordId: word.id, score, total: questions.length },
      })
      return
    }
    setIndex((value) => value + 1)
    setPicked(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!example) return null
  const correct = picked === question.exampleId
  const showScene = hasIllustration(word)

  return (
    <>
      <Page className={picked ? 'pb-32' : 'pb-10'}>
        <TopBar backTo={`/w/${word.id}`} backLabel="返回" title="练一练" />
        <p className="mt-3 text-[17px] font-medium text-clay-deep">
          第 {index + 1} / {questions.length} 题
        </p>
        <div className="mt-2 flex gap-2" aria-hidden="true">
          {questions.map((item, itemIndex) => (
            <span
              key={item.exampleId}
              className={`h-2.5 flex-1 rounded-full ${
                itemIndex < index ? 'bg-sage' : itemIndex === index ? 'bg-clay' : 'bg-line'
              }`}
            />
          ))}
        </div>
        <p className="mt-4 text-[18px] leading-8">
          {showScene ? '看这句英语，选出它对应的那幅画。' : '看这句英语，选出它对应的中文意思。'}
        </p>
        <div className="mt-3 flex items-start justify-between gap-3 rounded-[24px] bg-card p-4 ring-1 ring-line">
          <p className="text-[22px] font-semibold leading-8" lang="en">
            {question.sentence}
          </p>
          <SpeakerButton text={question.sentence} />
        </div>

        <div className="mt-4 grid gap-3">
          {question.optionIds.map((optionId) => {
            const option = word.examples.find((item) => item.id === optionId)
            const isCorrect = optionId === question.exampleId
            const isPicked = picked === optionId
            let ring = 'ring-line'
            if (picked && isCorrect) ring = 'ring-sage'
            else if (isPicked) ring = 'ring-danger'
            return (
              <button
                key={optionId}
                type="button"
                className={`tap overflow-hidden rounded-[24px] bg-card text-left ring-4 ${ring}`}
                aria-label={option?.zh ?? (showScene ? '画面' : '中文意思')}
                onClick={() => choose(optionId)}
              >
                {showScene ? (
                  <Scene wordId={word.id} variant={optionId} />
                ) : (
                  <p className="px-4 py-4 text-[20px] font-semibold leading-8">{option?.zh}</p>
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
            <p className={`text-[20px] font-semibold ${correct ? 'text-sage' : 'text-danger'}`}>
              {correct ? '对了。' : '再看一次。'}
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
            <p className="mt-2 text-[18px] leading-8 text-muted">{example.zh}</p>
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
