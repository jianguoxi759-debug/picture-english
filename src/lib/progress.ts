import { useSyncExternalStore } from 'react'

const KEY = 'picture-english.progress.v1'

export type Progress = {
  learned: string[]
  streak: number
  lastDate: string
  quizzes: number
}

const empty: Progress = { learned: [], streak: 0, lastDate: '', quizzes: 0 }

function readFromStorage(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return empty
    const record = parsed as Record<string, unknown>
    const learned = Array.isArray(record.learned)
      ? record.learned.filter((id): id is string => typeof id === 'string')
      : []
    return {
      learned,
      streak: typeof record.streak === 'number' && record.streak > 0 ? record.streak : 0,
      lastDate: typeof record.lastDate === 'string' ? record.lastDate : '',
      quizzes: typeof record.quizzes === 'number' && record.quizzes > 0 ? record.quizzes : 0,
    }
  } catch {
    return empty
  }
}

let snapshot: Progress = typeof localStorage === 'undefined' ? empty : readFromStorage()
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

function todayKey(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function shiftDays(days: number): string {
  const next = new Date()
  next.setDate(next.getDate() + days)
  return todayKey(next)
}

function nextStreak(lastDate: string, streak: number, today: string): number {
  if (lastDate === today) return Math.max(streak, 1)
  if (lastDate === shiftDays(-1)) return streak + 1
  return 1
}

function save(next: Progress) {
  snapshot = next
  localStorage.setItem(KEY, JSON.stringify(snapshot))
  emit()
  return snapshot
}

export function markLearned(wordId: string): Progress {
  const prev = snapshot
  const today = todayKey()
  const learned = prev.learned.includes(wordId) ? prev.learned : [...prev.learned, wordId]
  return save({
    learned,
    streak: nextStreak(prev.lastDate, prev.streak, today),
    lastDate: today,
    quizzes: prev.quizzes + 1,
  })
}

export function markStudied(wordIds: string[]): Progress {
  const prev = snapshot
  const today = todayKey()
  const learned = [...prev.learned]
  for (const wordId of wordIds) {
    if (!learned.includes(wordId)) learned.push(wordId)
  }
  return save({
    learned,
    streak: nextStreak(prev.lastDate, prev.streak, today),
    lastDate: today,
    quizzes: prev.quizzes + 1,
  })
}

export function todayKeyPublic(date = new Date()): string {
  return todayKey(date)
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, () => snapshot, () => snapshot)
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== KEY) return
    snapshot = readFromStorage()
    emit()
  })
}
