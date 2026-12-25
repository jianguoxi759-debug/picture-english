import { useSyncExternalStore } from 'react'
import { ex, type Word } from '../data/build.ts'
import { notebookScene, type Motif } from '../data/wordbookScenes.ts'
import { normalizeEnglish } from './parseBulkWords.ts'

const KEY = 'picture-english.custom-words.v1'

export const CUSTOM_GROUP = 11
export const CUSTOM_GROUP_ZH = '我添加的'
export const CUSTOM_ID_PREFIX = 'custom-'
export const NO_MEANING = '暂无释义'

export type CustomWordRecord = {
  id: string
  en: string
  zh: string
}

const MOTIFS: Motif[] = [
  'book',
  'talk',
  'feeling',
  'people',
  'place',
  'work',
  'home',
  'rule',
  'move',
  'time',
]

function hash(text: string): number {
  let value = 2166136261
  for (let index = 0; index < text.length; index += 1) {
    value ^= text.charCodeAt(index)
    value = Math.imul(value, 16777619)
  }
  return value >>> 0
}

function slugify(en: string): string {
  const slug = en
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return slug || 'word'
}

function meaningOf(zh: string): string {
  return zh.trim() || NO_MEANING
}

function exampleZh(en: string, zh: string, kind: 'know' | 'say' | 'use'): string {
  const meaning = zh.trim()
  if (!meaning) {
    if (kind === 'know') return `我认识 ${en} 这个词。`
    if (kind === 'say') return `请把 ${en} 说出来。`
    return `今天用一下 ${en}。`
  }
  if (kind === 'know') return `我知道 ${en}，意思是${meaning}。`
  if (kind === 'say') return `请说出 ${en}，也就是${meaning}。`
  return `今天用 ${en}，表示${meaning}。`
}

export function toWord(record: CustomWordRecord): Word {
  const salt = hash(record.en) % 97
  const motif = MOTIFS[salt % MOTIFS.length]
  const zh = meaningOf(record.zh)
  return {
    id: record.id,
    en: record.en,
    category: 'wordbook',
    cardZh: zh,
    pictureZh: zh,
    scene: notebookScene(motif, salt, 0),
    group: CUSTOM_GROUP,
    note: '这是你自己添加的词。画面是通用图，先记住英语和中文。',
    examples: [
      ex('e1', `I know ${record.en}.`, exampleZh(record.en, record.zh, 'know'), notebookScene(motif, salt, 1)),
      ex('e2', `Please say ${record.en}.`, exampleZh(record.en, record.zh, 'say'), notebookScene(motif, salt, 2)),
      ex('e3', `Use ${record.en} today.`, exampleZh(record.en, record.zh, 'use'), notebookScene(motif, salt, 3)),
    ],
  }
}

function readFromStorage(): CustomWordRecord[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const seen = new Set<string>()
    const records: CustomWordRecord[] = []
    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue
      const record = item as Record<string, unknown>
      if (typeof record.id !== 'string' || typeof record.en !== 'string') continue
      const en = record.en.trim()
      if (!en || !record.id.startsWith(CUSTOM_ID_PREFIX)) continue
      const key = normalizeEnglish(en)
      if (seen.has(key)) continue
      seen.add(key)
      records.push({
        id: record.id,
        en,
        zh: typeof record.zh === 'string' ? record.zh.trim() : '',
      })
    }
    return records
  } catch {
    return []
  }
}

let snapshot: CustomWordRecord[] = typeof localStorage === 'undefined' ? [] : readFromStorage()
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function save(next: CustomWordRecord[]) {
  snapshot = next
  localStorage.setItem(KEY, JSON.stringify(snapshot))
  emit()
  return snapshot
}

export function customWordRecords(): CustomWordRecord[] {
  return snapshot
}

export function customWordList(): Word[] {
  return snapshot.map(toWord)
}

export function isCustomWordId(id: string): boolean {
  return id.startsWith(CUSTOM_ID_PREFIX)
}

export function nextCustomId(en: string, taken: Set<string>): string {
  const base = `${CUSTOM_ID_PREFIX}${slugify(en)}`
  if (!taken.has(base)) return base
  let index = 2
  while (taken.has(`${base}-${index}`)) index += 1
  return `${base}-${index}`
}

export function addCustomWords(entries: { en: string; zh: string }[]): CustomWordRecord[] {
  const taken = new Set(snapshot.map((record) => record.id))
  const existing = new Set(snapshot.map((record) => normalizeEnglish(record.en)))
  const added: CustomWordRecord[] = []
  for (const entry of entries) {
    const en = entry.en.trim()
    const key = normalizeEnglish(en)
    if (!en || existing.has(key)) continue
    const record = { id: nextCustomId(en, taken), en, zh: entry.zh.trim() }
    taken.add(record.id)
    existing.add(key)
    added.push(record)
  }
  if (added.length === 0) return snapshot
  return save([...snapshot, ...added])
}

export function deleteCustomWord(id: string): CustomWordRecord[] {
  if (!isCustomWordId(id)) return snapshot
  const next = snapshot.filter((record) => record.id !== id)
  if (next.length === snapshot.length) return snapshot
  return save(next)
}

export function useCustomWords(): Word[] {
  const records = useSyncExternalStore(subscribe, () => snapshot, () => snapshot)
  return records.map(toWord)
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== KEY) return
    snapshot = readFromStorage()
    emit()
  })
}
