export function isLongSentence(text: string): boolean {
  const trimmed = text.trim()
  if (!trimmed) return false
  if (/[.?!]$/.test(trimmed)) return true
  if (/\S\s*\/\s*\S/.test(trimmed)) return true
  return trimmed.split(/\s+/).filter(Boolean).length >= 4
}
