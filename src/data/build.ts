import type { Glyph } from '../scenes/glyphs.ts'

export type CategoryId = 'prepositions' | 'phrasal' | 'verbs'

export type Example = {
  id: string
  en: string
  zh: string
  scene: Glyph[]
}

export type Word = {
  id: string
  en: string
  category: CategoryId
  cardZh: string
  pictureZh: string
  scene: Glyph[]
  examples: Example[]
}

export function ex(id: string, en: string, zh: string, scene: Glyph[]): Example {
  return { id, en, zh, scene }
}

export function prep(word: Omit<Word, 'category'>): Word {
  return { ...word, category: 'prepositions' }
}

export function phrasal(word: Omit<Word, 'category'>): Word {
  return { ...word, category: 'phrasal' }
}

export function verb(word: Omit<Word, 'category'>): Word {
  return { ...word, category: 'verbs' }
}
