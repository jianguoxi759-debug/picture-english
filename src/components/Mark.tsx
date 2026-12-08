export function Mark({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#9A4316" />
      <path d="M9 32C15 16 33 16 39 32" fill="none" stroke="#FFF8F1" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="20" y="27" width="8" height="8" rx="2" fill="#F3E2CE" />
    </svg>
  )
}
