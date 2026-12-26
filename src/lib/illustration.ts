import type { Word } from '../data/build.ts'

export function hasIllustration(word: Word): boolean {
  if (word.category !== 'wordbook') return true
  return word.showScene === true
}

export function isSentenceEntry(word: Word): boolean {
  return word.pos === 'sentence'
}
