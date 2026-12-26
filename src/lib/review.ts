import type { Word } from '../data/words.ts'
import { getWord, words } from '../data/words.ts'

export type PictureRef = {
  wordId: string
  variant: string
}

export type ReviewQuestion = {
  wordId: string
  exampleId: string
  sentence: string
  zh: string
  options: PictureRef[]
}

function hash(text: string): number {
  let value = 2166136261
  for (let index = 0; index < text.length; index += 1) {
    value ^= text.charCodeAt(index)
    value = Math.imul(value, 16777619)
  }
  return value >>> 0
}

function mix(seed: number): () => number {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let next = Math.imul(state ^ (state >>> 15), 1 | state)
    next = (next + Math.imul(next ^ (next >>> 7), 61 | next)) ^ next
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296
  }
}

function shuffle<T>(items: T[], seed: number): T[] {
  const copy = [...items]
  const random = mix(seed)
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1))
    const current = copy[index]
    copy[index] = copy[swap]
    copy[swap] = current
  }
  return copy
}

function exampleZh(word: Word, variant: string): string | undefined {
  return word.examples.find((example) => example.id === variant)?.zh
}

function pickExample(word: Word, seed: number, usedZh: Set<string>) {
  const unused = word.examples.filter((example) => !usedZh.has(example.zh))
  const pool = unused.length > 0 ? unused : word.examples
  return pool[seed % pool.length]
}

export function reviewOptionZh(option: PictureRef, question: ReviewQuestion): string {
  if (option.wordId === question.wordId && option.variant === question.exampleId) return question.zh
  const optionWord = getWord(option.wordId)
  if (!optionWord) return '中文意思'
  return exampleZh(optionWord, option.variant) ?? optionWord.cardZh
}

export function buildDaily(day: string, source: Word[] = words, count = 10): ReviewQuestion[] {
  const order = shuffle(source, hash(day))
  return order.slice(0, count).map((word, index) => {
    const example = word.examples[index % word.examples.length]
    const usedIds = new Set<string>([word.id])
    const usedZh = new Set<string>([example.zh])
    const distractors: PictureRef[] = []

    const tryAdd = (candidate: Word | undefined, seed: number) => {
      if (!candidate || usedIds.has(candidate.id) || distractors.length >= 2) return
      const picked = pickExample(candidate, seed, usedZh)
      if (!picked || usedZh.has(picked.zh)) return
      usedIds.add(candidate.id)
      usedZh.add(picked.zh)
      distractors.push({ wordId: candidate.id, variant: picked.id })
    }

    tryAdd(order[(index + 11) % order.length], index + 11)
    tryAdd(order[(index + 23) % order.length], index + 23)
    let extra = 0
    while (distractors.length < 2 && extra < order.length) {
      tryAdd(order[(index + 30 + extra) % order.length], index + 30 + extra)
      extra += 1
    }

    const options = distractors.slice(0, 2)
    options.splice(index % 3, 0, { wordId: word.id, variant: example.id })
    return {
      wordId: word.id,
      exampleId: example.id,
      sentence: example.en,
      zh: example.zh,
      options,
    }
  })
}
