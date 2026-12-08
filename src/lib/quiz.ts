import type { Word } from '../data/words.ts'

export type QuizQuestion = {
  exampleId: string
  sentence: string
  optionIds: string[]
}

export function buildQuiz(word: Word): QuizQuestion[] {
  const ids = word.examples.map((example) => example.id)
  return word.examples.map((example, index) => {
    const others = ids.filter((id) => id !== example.id)
    const optionIds = [others[index % others.length], others[(index + 1) % others.length]]
    optionIds.splice(index % 3, 0, example.id)
    return {
      exampleId: example.id,
      sentence: example.en,
      optionIds,
    }
  })
}
