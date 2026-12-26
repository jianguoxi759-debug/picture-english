import { useEffect, useId, useState } from 'react'
import { speakEnglish, subscribeSpeech } from '../lib/speech.ts'

export function SpeakerButton({ text }: { text: string }) {
  const id = useId()
  const [owner, setOwner] = useState<string | null>(null)
  const [unavailableFor, setUnavailableFor] = useState<string | null>(null)
  const [errorFor, setErrorFor] = useState<string | null>(null)
  const speaking = owner === id
  const unavailable = unavailableFor === text
  const playbackError = errorFor === text

  useEffect(() => subscribeSpeech(setOwner), [])

  return (
    <div className="flex shrink-0 flex-col items-end gap-1">
      <button
        type="button"
        className={`tap flex h-12 w-12 items-center justify-center rounded-full ${
          speaking ? 'bg-clay-deep text-white' : 'bg-gold text-ink'
        }`}
        aria-label={`朗读：${text}`}
        aria-pressed={speaking}
        onClick={() => {
          setErrorFor(null)
          const ok = speakEnglish(text, id, () => setErrorFor(text))
          setUnavailableFor(ok ? null : text)
        }}
      >
        <SpeakerIcon />
      </button>
      {speaking ? (
        <span role="status" className="text-[17px] font-medium text-clay-deep">
          正在朗读
        </span>
      ) : null}
      {unavailable ? (
        <span role="status" className="max-w-36 text-right text-[17px] leading-6 text-muted">
          这台设备暂时不能朗读
        </span>
      ) : null}
      {playbackError ? (
        <span role="status" className="w-28 text-right text-[15px] leading-5 text-muted">
          没声音请关掉手机静音键并调大音量
        </span>
      ) : null}
    </div>
  )
}

function SpeakerIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
      <path d="M3 10h4.5L14 4.5v17L7.5 16H3z" fill="currentColor" />
      <path d="M17 9.2c1.8 1.4 1.8 6.2 0 7.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M19.6 6.6c3 2.4 3 10.4 0 12.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
