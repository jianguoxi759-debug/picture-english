import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function TopBar({
  backTo,
  backLabel,
  title,
  right,
}: {
  backTo: string
  backLabel: string
  title: string
  right?: ReactNode
}) {
  return (
    <header className="grid grid-cols-[auto_1fr_auto] items-center gap-2 pt-[max(0.25rem,env(safe-area-inset-top))]">
      <Link to={backTo} className="tap flex h-12 items-center gap-1 rounded-full pr-3 text-[17px] font-medium">
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <path d="M11 3 L5 9 L11 15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {backLabel}
      </Link>
      <h1 className="truncate text-center text-[18px] font-semibold">{title}</h1>
      <div className="flex min-w-12 justify-end">{right}</div>
    </header>
  )
}
