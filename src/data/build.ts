import type { Glyph } from '../scenes/glyphs.ts'

export type CategoryId = 'wordbook' | 'prepositions' | 'phrasal' | 'verbs'

export type WordPos =
  | 'verb'
  | 'preposition'
  | 'adjective'
  | 'collocation'
  | 'noun'
  | 'adverb'
  | 'pronoun'
  | 'conjunction'
  | 'sentence'
  | 'interjection'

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
  focus?: boolean
  note?: string
  group?: number
  pos?: WordPos
  showScene?: boolean
  ipa?: string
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

export function notebook(word: Omit<Word, 'category'>): Word {
  return { ...word, category: 'wordbook' }
}
