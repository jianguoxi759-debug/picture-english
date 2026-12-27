import type { Glyph } from '../scenes/glyphs.ts'
import type { CategoryId, Example, Word } from './build.ts'
import { phrasals } from './phrasal.ts'
import { prepositions } from './prepositions.ts'
import { verbs } from './verbs.ts'
import { wordbook } from './wordbook.ts'
import { wordbookMore } from './wordbookMore.ts'
import { weeklyExisting, wordbookWeekly } from './wordbookWeekly.ts'

export type { CategoryId, Example, Word }
export { weeklyExisting }

export type Category = {
  id: CategoryId
  zh: string
  en: string
  blurb: string
  previewWordId: string
}

export const categories: Category[] = [
  {
    id: 'wordbook',
    zh: '我的单词本',
    en: 'My wordbook',
    blurb: '按笔记本分组，一天一组',
    previewWordId: 'visit',
  },
  {
    id: 'prepositions',
    zh: '介词',
    en: 'Prepositions',
    blurb: '位置其实是一幅画',
    previewWordId: 'over',
  },
  {
    id: 'phrasal',
    zh: '短语动词',
    en: 'Phrasal verbs',
    blurb: '小词把方向画出来',
    previewWordId: 'give-up',
  },
  {
    id: 'verbs',
    zh: '多义动词',
    en: 'Core verbs',
    blurb: '一个动作，很多画面',
    previewWordId: 'get',
  },
]

export const words: Word[] = [...wordbook, ...wordbookMore, ...wordbookWeekly, ...prepositions, ...phrasals, ...verbs]

export const wordbookGroups = [
  { id: 1, zh: '第1组', hint: 'glory 这一页' },
  { id: 2, zh: '第2组', hint: 'abandoned 这一页' },
  { id: 3, zh: '第3组', hint: 'visit 这一页' },
  { id: 4, zh: '第4组', hint: 'foreigners 这一页' },
  { id: 5, zh: '第5组', hint: 'factory 这一页' },
  { id: 6, zh: '第6组', hint: 'long time no see 这一页' },
  { id: 7, zh: '第7组', hint: 'heaven 这一页' },
  { id: 8, zh: '第8组', hint: 'connection 这一页' },
  { id: 9, zh: '第9组', hint: 'recently 这一页' },
  { id: 10, zh: '第10组', hint: 'worry 这一页' },
  { id: 11, zh: '第11组 · 每周复习 12.10–12.13', hint: '喝茶、机场、酒店、打车' },
  { id: 12, zh: '第12组 · 每周复习 12.14–12.20', hint: '购物、餐厅、问路、入境' },
  { id: 13, zh: '第13组 · 每周复习 12.21–12.27', hint: '地铁、退房、换钱、安检' },
]

export const lastWordbookGroup = wordbookGroups[wordbookGroups.length - 1]?.id ?? 10

function assertCatalog(list: Word[]) {
  const ids = new Set<string>()
  const problems: string[] = []
  for (const word of list) {
    if (ids.has(word.id)) problems.push(`重复的词：${word.id}`)
    ids.add(word.id)
    if (word.examples.length < 3 || word.examples.length > 4) {
      problems.push(`${word.id} 例句数量 ${word.examples.length}`)
    }
    if (word.scene.length === 0) problems.push(`${word.id} 没有核心画面`)
    if (word.category === 'wordbook' && (word.pos == null || typeof word.showScene !== 'boolean')) {
      problems.push(`${word.id} 没有标明词性或是否显示画面`)
    }
    const exampleIds = new Set<string>()
    const exampleZh = new Set<string>()
    for (const example of word.examples) {
      if (exampleIds.has(example.id)) problems.push(`${word.id} 例句重复 ${example.id}`)
      exampleIds.add(example.id)
      if (exampleZh.has(example.zh)) problems.push(`${word.id} 中文例句重复 ${example.zh}`)
      exampleZh.add(example.zh)
      const count = example.en.trim().split(/\s+/).filter(Boolean).length
      if (count < 2 || count > 9) problems.push(`${word.id}/${example.id}「${example.en}」有 ${count} 个词`)
      if (!example.zh.trim() || !example.scene.length) problems.push(`${word.id}/${example.id} 说明或画面空了`)
    }
  }
  if (problems.length > 0) throw new Error(`词表还没写好：\n${problems.join('\n')}`)
}

assertCatalog(words)

export function isCategoryId(id: string): id is CategoryId {
  return categories.some((category) => category.id === id)
}

export function getCategory(id: string): Category | undefined {
  return categories.find((category) => category.id === id)
}

export function wordsIn(category: CategoryId): Word[] {
  return words.filter((word) => word.category === category)
}

export function wordsInGroup(group: number): Word[] {
  return words.filter((word) => word.category === 'wordbook' && word.group === group)
}

export function getWord(id: string): Word | undefined {
  return words.find((word) => word.id === id)
}

export function sceneFor(wordId: string, variant: string): Glyph[] | undefined {
  const word = getWord(wordId)
  if (!word) return undefined
  if (variant === 'core') return word.scene
  return word.examples.find((example) => example.id === variant)?.scene
}

export function learnedIn(category: CategoryId, learned: string[]): number {
  const ids = new Set(wordsIn(category).map((word) => word.id))
  return learned.filter((id) => ids.has(id)).length
}

export function searchWords(query: string): Word[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return []
  return words.filter((word) => {
    const haystack = [word.en, word.cardZh, word.pictureZh, word.note ?? '', ...word.examples.flatMap((example) => [example.en, example.zh])]
      .join('\n')
      .toLowerCase()
    return haystack.includes(needle)
  })
}

export function findExample(word: Word, exampleId: string): Example | undefined {
  return word.examples.find((example) => example.id === exampleId)
}
