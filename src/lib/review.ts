import { allWords, type Word } from '../data/words.ts'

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

export function buildDaily(day: string, source: Word[] = allWords(), count = 10): ReviewQuestion[] {
  const order = shuffle(source, hash(day))
  const pool = order.length >= 3 ? order : shuffle(allWords(), hash(`${day}-pool`))
  return order.slice(0, count).map((word, index) => {
    const example = word.examples[index % word.examples.length]
    const options: PictureRef[] = [
      { wordId: pool[(index + 11) % pool.length].id, variant: 'core' },
      { wordId: pool[(index + 23) % pool.length].id, variant: 'core' },
    ].filter((option) => option.wordId !== word.id)
    while (options.length < 2) {
      const extra = pool[(index + 30 + options.length) % pool.length]
      if (extra.id !== word.id && !options.some((option) => option.wordId === extra.id)) {
        options.push({ wordId: extra.id, variant: 'core' })
      } else {
        const fallback = pool.find((item) => item.id !== word.id && !options.some((option) => option.wordId === item.id))
        if (!fallback) break
        options.push({ wordId: fallback.id, variant: 'core' })
      }
    }
    const pictures = options.slice(0, 2)
    pictures.splice(index % 3, 0, { wordId: word.id, variant: example.id })
    return {
      wordId: word.id,
      exampleId: example.id,
      sentence: example.en,
      zh: example.zh,
      options: pictures,
    }
  })
}
