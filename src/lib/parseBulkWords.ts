export type ParsedBulkEntry = {
  en: string
  zh: string
}

const CJK = /[\u3400-\u9fff]/

function cleanEnglish(value: string): string {
  return value.replace(/\s+/g, ' ').trim()
}

function splitEntry(raw: string): ParsedBulkEntry | null {
  const text = raw.replace(/\u3000/g, ' ').trim()
  if (!text) return null

  const explicit = text.match(/^(.+?)\s*[:：=]\s*(.+)$/)
  if (explicit) {
    const en = cleanEnglish(explicit[1])
    if (!/[A-Za-z]/.test(en)) return null
    return { en, zh: explicit[2].trim() }
  }

  const dashed = text.match(/^(.+?)\s+-\s+(.+)$/)
  if (dashed) {
    const en = cleanEnglish(dashed[1])
    if (!/[A-Za-z]/.test(en)) return null
    return { en, zh: dashed[2].trim() }
  }

  if (text.includes('\t')) {
    const [head, ...rest] = text.split('\t')
    const en = cleanEnglish(head)
    if (!/[A-Za-z]/.test(en)) return null
    return { en, zh: rest.join(' ').trim() }
  }

  const cjkAt = text.search(CJK)
  if (cjkAt > 0) {
    const en = cleanEnglish(text.slice(0, cjkAt))
    if (!/[A-Za-z]/.test(en)) return null
    return { en, zh: text.slice(cjkAt).trim() }
  }

  const en = cleanEnglish(text)
  if (!/[A-Za-z]/.test(en)) return null
  return { en, zh: '' }
}

export function parseBulkWords(text: string): ParsedBulkEntry[] {
  return text
    .split(/[\n\r,，]+/)
    .map((chunk) => splitEntry(chunk))
    .filter((entry): entry is ParsedBulkEntry => Boolean(entry))
}

export function normalizeEnglish(en: string): string {
  return cleanEnglish(en).toLowerCase()
}
