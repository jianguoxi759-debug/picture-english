let token = 0
let currentOwner: string | null = null
const listeners = new Set<(owner: string | null) => void>()

function emit(owner: string | null) {
  currentOwner = owner
  listeners.forEach((listener) => listener(owner))
}

export function subscribeSpeech(listener: (owner: string | null) => void) {
  listeners.add(listener)
  listener(currentOwner)
  return () => {
    listeners.delete(listener)
  }
}

function englishVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices()
  const normalized = (lang: string) => lang.toLowerCase().replace('_', '-')
  return (
    voices.find((voice) => normalized(voice.lang).startsWith('en-us')) ??
    voices.find((voice) => normalized(voice.lang).startsWith('en'))
  )
}

export function speakEnglish(text: string, owner: string): boolean {
  const synth = window.speechSynthesis
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return false

  const my = ++token
  const started = performance.now()
  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = 'en-US'
  utter.rate = 0.92
  const voice = englishVoice()
  if (voice) utter.voice = voice

  const finish = () => {
    if (my !== token) return
    const hold = Math.max(0, 1600 - (performance.now() - started))
    window.setTimeout(() => {
      if (my !== token) return
      emit(null)
    }, hold)
  }
  utter.onend = finish
  utter.onerror = finish

  try {
    synth.cancel()
    synth.speak(utter)
  } catch {
    return false
  }

  emit(owner)
  window.setTimeout(finish, Math.min(9000, 1200 + text.length * 70))
  return true
}
