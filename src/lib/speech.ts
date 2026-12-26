let token = 0
let currentOwner: string | null = null
let activeUtterance: SpeechSynthesisUtterance | null = null
let cachedVoices: SpeechSynthesisVoice[] = []
const listeners = new Set<(owner: string | null) => void>()

const PREFERRED_VOICE_NAMES = ['samantha', 'aaron', 'nicky', 'alex', 'daniel']
const NOVELTY_VOICE_NAMES = [
  'albert',
  'bubbles',
  'bells',
  'whisper',
  'bad news',
  'bahh',
  'boing',
  'cellos',
  'deranged',
  'good news',
  'hysterical',
  'pipe organ',
  'trinoids',
  'zarvox',
  'jester',
  'organ',
  'superstar',
  'wobble',
]

function emit(owner: string | null) {
  currentOwner = owner
  listeners.forEach((listener) => listener(owner))
}

function normalizeLang(lang: string) {
  return lang.toLowerCase().replace(/_/g, '-')
}

function refreshVoices() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  const voices = window.speechSynthesis.getVoices()
  if (voices.length) cachedVoices = voices
}

function listenForVoices() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  refreshVoices()
  window.speechSynthesis.addEventListener('voiceschanged', refreshVoices)
}

listenForVoices()

function isNoveltyVoice(voice: SpeechSynthesisVoice) {
  const name = voice.name.toLowerCase()
  return NOVELTY_VOICE_NAMES.some((novelty) => name.includes(novelty))
}

function englishVoice(): SpeechSynthesisVoice | undefined {
  refreshVoices()
  if (!cachedVoices.length) return undefined

  const enUs = cachedVoices.filter((voice) => normalizeLang(voice.lang).startsWith('en-us'))
  const localEnUs = enUs.filter((voice) => voice.localService)
  const pool = (localEnUs.length ? localEnUs : enUs).filter((voice) => !isNoveltyVoice(voice))
  if (!pool.length) return undefined

  for (const preferred of PREFERRED_VOICE_NAMES) {
    const match = pool.find((voice) => voice.name.toLowerCase().includes(preferred))
    if (match) return match
  }

  return pool.find((voice) => voice.default) ?? pool[0]
}

export function subscribeSpeech(listener: (owner: string | null) => void) {
  listeners.add(listener)
  listener(currentOwner)
  return () => {
    listeners.delete(listener)
  }
}

export function speakEnglish(text: string, owner: string, onError?: () => void): boolean {
  const synth = window.speechSynthesis
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return false

  const my = ++token
  const started = performance.now()
  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = 'en-US'
  utter.rate = 0.92
  const voice = englishVoice()
  if (voice) utter.voice = voice
  activeUtterance = utter

  const finish = () => {
    if (my !== token) return
    const hold = Math.max(0, 1600 - (performance.now() - started))
    window.setTimeout(() => {
      if (my !== token) return
      if (activeUtterance === utter) activeUtterance = null
      emit(null)
    }, hold)
  }

  utter.onend = finish
  utter.onerror = (event) => {
    const error = event.error
    if (error === 'interrupted' || error === 'canceled') {
      finish()
      return
    }
    if (my === token) {
      onError?.()
      if (activeUtterance === utter) activeUtterance = null
      emit(null)
    }
  }

  try {
    if (synth.paused) synth.resume()
    if (synth.speaking || synth.pending) synth.cancel()
    synth.speak(utter)
    if (synth.paused) synth.resume()
  } catch {
    if (activeUtterance === utter) activeUtterance = null
    return false
  }

  emit(owner)
  window.setTimeout(finish, Math.min(9000, 1200 + text.length * 70))
  return true
}
