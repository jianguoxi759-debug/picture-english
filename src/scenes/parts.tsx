import type { ReactNode } from 'react'
import { C } from './palette.ts'

type Mood = 'smile' | 'calm' | 'angry' | 'think'
type Gaze = 'mid' | 'up' | 'down'
type Pose = 'stand' | 'sit' | 'jump' | 'run' | 'rise' | 'lie' | 'stretch'

const limb = {
  stroke: C.ink,
  strokeWidth: 4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  fill: 'none' as const,
}

function Face({
  cx,
  cy,
  mood,
  gaze,
}: {
  cx: number
  cy: number
  mood: Mood
  gaze: Gaze
}) {
  const dy = gaze === 'up' ? -3.2 : gaze === 'down' ? 2.2 : 0
  let mouth: ReactNode
  if (mood === 'smile') {
    mouth = (
      <path d={`M${cx - 5} ${cy + 4} q5 6 10 0`} fill="none" stroke={C.ink} strokeWidth="1.7" strokeLinecap="round" />
    )
  } else if (mood === 'calm') {
    mouth = <path d={`M${cx - 4} ${cy + 5} h8`} stroke={C.ink} strokeWidth="1.7" strokeLinecap="round" />
  } else if (mood === 'angry') {
    mouth = (
      <path d={`M${cx - 4.5} ${cy + 6} q4.5 -5 9 0`} fill="none" stroke={C.ink} strokeWidth="1.7" strokeLinecap="round" />
    )
  } else {
    mouth = (
      <path d={`M${cx - 4} ${cy + 5} q5 2 9 -1`} fill="none" stroke={C.ink} strokeWidth="1.7" strokeLinecap="round" />
    )
  }

  return (
    <g>
      <path d={`M${cx - 12} ${cy - 2} Q${cx} ${cy - 22} ${cx + 12} ${cy - 2}`} fill={C.hair} />
      <circle cx={cx} cy={cy} r="14" fill={C.skin} stroke={C.ink} strokeWidth="2.5" />
      <path d={`M${cx - 11} ${cy - 5} Q${cx} ${cy - 18} ${cx + 11} ${cy - 5}`} fill={C.hair} />
      {mood === 'angry' ? (
        <g stroke={C.ink} strokeWidth="1.6" strokeLinecap="round">
          <path d={`M${cx - 8} ${cy - 7} l5 2.2`} />
          <path d={`M${cx + 8} ${cy - 7} l-5 2.2`} />
        </g>
      ) : null}
      <circle cx={cx - 4.6} cy={cy - 1 + dy} r="1.55" fill={C.ink} />
      <circle cx={cx + 4.6} cy={cy - 1 + dy} r="1.55" fill={C.ink} />
      <circle cx={cx - 7} cy={cy + 3.5} r="2" fill="#F0A07A" opacity="0.85" />
      <circle cx={cx + 7} cy={cy + 3.5} r="2" fill="#F0A07A" opacity="0.85" />
      {mouth}
    </g>
  )
}

export function Frame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 320 200" className="block h-auto w-full" aria-hidden="true">
      <rect width="320" height="200" fill={C.paper} />
      {children}
    </svg>
  )
}

export function Ground() {
  return (
    <g>
      <path d="M0 168 H320 V200 H0 Z" fill="#F6EBDD" />
      <path d="M20 168 H300" stroke={C.line} strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

export function Shadow({ cx, cy, rx = 26 }: { cx: number; cy: number; rx?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry="6" fill="#E7D3C0" />
}

export function Buddy({
  x,
  y,
  pose = 'stand',
  mood = 'smile',
  gaze = 'mid',
  flip = false,
  bob = false,
  scale = 1,
}: {
  x: number
  y: number
  pose?: Pose
  mood?: Mood
  gaze?: Gaze
  flip?: boolean
  bob?: boolean
  scale?: number
}) {
  let face = <Face cx={0} cy={-56} mood={mood} gaze={gaze} />
  let limbs: ReactNode = (
    <g {...limb}>
      <path d="M0 -42 v18" />
      <path d="M0 -36 l-16 10 M0 -36 l16 8" />
      <path d="M0 -24 l-8 24 M0 -24 l8 24" />
    </g>
  )

  if (pose === 'sit') {
    face = <Face cx={0} cy={-48} mood={mood} gaze={gaze} />
    limbs = (
      <g {...limb}>
        <path d="M0 -34 v12" />
        <path d="M0 -28 l-14 8 M0 -28 l14 -6" />
        <path d="M0 -22 l18 2 l4 14" />
        <path d="M2 -22 l12 8 l6 10" />
      </g>
    )
  } else if (pose === 'jump') {
    face = <Face cx={0} cy={-56} mood={mood} gaze={gaze} />
    limbs = (
      <g {...limb} transform="translate(0 -24)">
        <path d="M0 -42 v16" />
        <path d="M0 -36 l-14 -12 M0 -36 l14 -10" />
        <path d="M0 -26 l-12 12 M0 -26 l12 10" />
      </g>
    )
  } else if (pose === 'run') {
    face = <Face cx={4} cy={-56} mood={mood} gaze={gaze} />
    limbs = (
      <g {...limb} transform="rotate(-14)">
        <path d="M0 -42 v16" />
        <path d="M0 -36 l-18 0 M0 -36 l14 -12" />
        <path d="M0 -26 l-16 22 M0 -26 l14 16" />
      </g>
    )
  } else if (pose === 'rise') {
    face = <Face cx={-2} cy={-58} mood={mood} gaze={gaze === 'mid' ? 'up' : gaze} />
    limbs = (
      <g {...limb}>
        <path d="M-2 -44 L2 -26" />
        <path d="M-2 -38 L-18 -24" />
        <path d="M0 -36 L16 -50" />
        <path d="M2 -26 L-4 -6 L8 0" />
        <path d="M2 -26 L22 -2" />
      </g>
    )
  } else if (pose === 'lie') {
    face = <Face cx={-36} cy={-16} mood={mood} gaze={gaze} />
    limbs = (
      <g {...limb}>
        <path d="M-22 -2 h58" />
        <path d="M-4 -2 l8 -12" />
        <path d="M24 -2 l8 8" />
      </g>
    )
  } else if (pose === 'stretch') {
    face = <Face cx={0} cy={-56} mood={mood} gaze="up" />
    limbs = (
      <g {...limb}>
        <path d="M0 -42 v18" />
        <path d="M0 -36 l-16 -18 M0 -36 l16 -18" />
        <path d="M0 -24 l-8 24 M0 -24 l8 24" />
      </g>
    )
  }

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <g className={bob ? 'anim-bob' : undefined}>
        {pose === 'jump' ? <g transform="translate(0 -24)">{face}</g> : face}
        {limbs}
      </g>
    </g>
  )
}

export function ClayPath({
  d,
  head,
  travel = true,
  width = 7,
}: {
  d: string
  head?: { x: number; y: number; rotate: number }
  travel?: boolean
  width?: number
}) {
  return (
    <g>
      <path d={d} fill="none" stroke={C.clay} strokeWidth={width} strokeLinecap="round" className="anim-draw" />
      {head ? (
        <path
          d="M-10 -6.5 L5 0 L-10 6.5"
          transform={`translate(${head.x} ${head.y}) rotate(${head.rotate})`}
          fill="none"
          stroke={C.clay}
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      {travel ? (
        <circle r="6.5" fill={C.clayDeep}>
          <animateMotion dur="3.2s" repeatCount="indefinite" path={d} />
        </circle>
      ) : null}
    </g>
  )
}

export function UpArrow({ x, y, h = 64 }: { x: number; y: number; h?: number }) {
  const top = y - h
  return (
    <g stroke={C.clay} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${x} ${y} V${top}`} className="anim-draw" />
      <path d={`M${x - 9} ${top + 14} L${x} ${top - 2} L${x + 9} ${top + 14}`} />
    </g>
  )
}

export function Point({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="13" fill="none" stroke={C.clay} strokeWidth="3" className="anim-pulse" />
      <circle cx={x} cy={y} r="5" fill={C.clayDeep} />
    </g>
  )
}

export function Contact({ x, y, w = 28 }: { x: number; y: number; w?: number }) {
  return <ellipse cx={x} cy={y} rx={w / 2} ry="5.5" fill={C.clay} className="anim-pulse" />
}

export function Gap({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={C.clay} strokeWidth="4" strokeLinecap="round">
      <path d={`M${x - 10} ${y + 8} l7 -10`} />
      <path d={`M${x + 10} ${y + 8} l-7 -10`} />
    </g>
  )
}

export function SpeedLines({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={C.clay} strokeWidth="4" strokeLinecap="round" className="anim-dash">
      <path d={`M${x} ${y} h-30`} />
      <path d={`M${x - 4} ${y + 14} h-22`} />
      <path d={`M${x + 2} ${y - 14} h-18`} />
    </g>
  )
}

export function Gear({ x, y, r = 26 }: { x: number; y: number; r?: number }) {
  const teeth = Array.from({ length: 8 }, (_, index) => {
    const angle = (index / 8) * Math.PI * 2
    const x1 = Math.cos(angle) * (r - 4)
    const y1 = Math.sin(angle) * (r - 4)
    const x2 = Math.cos(angle) * (r + 8)
    const y2 = Math.sin(angle) * (r + 8)
    return `M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`
  }).join(' ')

  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="anim-spin" stroke={C.clay} strokeWidth="4" strokeLinecap="round" fill="none">
        <circle r={r - 2} />
        <circle r="6" fill={C.clay} stroke="none" />
        <path d={teeth} />
      </g>
    </g>
  )
}

export function Flame({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="anim-bob">
      <path d="M0 20 C12 10 10 -4 2 -18 C8 -6 16 2 12 16 C18 6 16 -8 8 -20 C22 -2 20 16 8 24 C0 28 -10 22 0 20 Z" fill={C.clay} />
    </g>
  )
}

export function House({ x, y, w = 78 }: { x: number; y: number; w?: number }) {
  const h = 62
  return (
    <g>
      <rect x={x} y={y - h} width={w} height={h} rx="4" fill={C.white} stroke={C.ink} strokeWidth="2.5" />
      <path
        d={`M${x - 8} ${y - h + 8} L${x + w / 2} ${y - h - 22} L${x + w + 8} ${y - h + 8}`}
        fill="#E7C7A8"
        stroke={C.ink}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x={x + w / 2 - 9} y={y - 28} width="18" height="28" rx="2" fill={C.ink} />
      <rect x={x + 12} y={y - h + 16} width="16" height="14" rx="2" fill={C.skySoft} stroke={C.ink} strokeWidth="2" />
    </g>
  )
}

export function Tree({ x, y, sway = false }: { x: number; y: number; sway?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={sway ? 'anim-sway' : undefined}>
        <path d="M0 0 v-34" stroke={C.trunk} strokeWidth="6" strokeLinecap="round" />
        <circle cx="-14" cy="-40" r="14" fill={C.leaf} />
        <circle cx="14" cy="-38" r="13" fill={C.leaf} />
        <circle cx="0" cy="-52" r="18" fill={C.leaf} />
      </g>
    </g>
  )
}

export function Table({ x, y, w = 130 }: { x: number; y: number; w?: number }) {
  return (
    <g stroke={C.ink} strokeLinecap="round" fill="none">
      <path d={`M${x} ${y} h${w}`} strokeWidth="5" />
      <path d={`M${x + 14} ${y} v24 M${x + w - 14} ${y} v24`} strokeWidth="4" />
    </g>
  )
}

export function Wall({ x, y, w = 28, h = 74 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill="#E4CDB6" stroke={C.ink} strokeWidth="2.5" />
      <path
        d={`M${x} ${y + h / 2} h${w} M${x + w / 2} ${y} v${h / 2} M${x} ${y + (3 * h) / 4} h${w / 2} M${x + w / 2} ${y + (3 * h) / 4} h${w / 2}`}
        stroke="#C9AD92"
        strokeWidth="2"
      />
    </g>
  )
}

export function MiniHead({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="12" fill={C.skin} stroke={C.ink} strokeWidth="2" />
      <path d={`M${x - 9} ${y - 4} Q${x} ${y - 16} ${x + 9} ${y - 4}`} fill={C.hair} />
      <circle cx={x - 3.4} cy={y - 1} r="1.2" fill={C.ink} />
      <circle cx={x + 3.4} cy={y - 1} r="1.2" fill={C.ink} />
      <path d={`M${x - 3} ${y + 4} q3 3 6 0`} stroke={C.ink} strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </g>
  )
}

export function Flag({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y} v-40`} stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
      <path d={`M${x} ${y - 40} l18 8 l-18 8`} fill={C.clay} />
    </g>
  )
}

export function Bus({ x, y, w = 118 }: { x: number; y: number; w?: number }) {
  return (
    <g>
      <rect x={x} y={y - 52} width={w} height={46} rx="10" fill={C.white} stroke={C.ink} strokeWidth="2.5" />
      <rect x={x + 12} y={y - 42} width="28" height="16" rx="3" fill={C.skySoft} stroke={C.ink} strokeWidth="2" />
      <rect x={x + 48} y={y - 42} width="26" height="16" rx="3" fill={C.skySoft} stroke={C.ink} strokeWidth="2" />
      <path d={`M${x + w - 24} ${y - 42} v28`} stroke={C.ink} strokeWidth="2.5" />
      <circle cx={x + 28} cy={y - 4} r="7" fill={C.ink} />
      <circle cx={x + w - 30} cy={y - 4} r="7" fill={C.ink} />
    </g>
  )
}

export function Chair({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={C.ink} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x} ${y} v-36 h32 v36`} />
      <path d={`M${x} ${y - 36} v-26 h6`} />
      <path d={`M${x + 8} ${y} v12 M${x + 26} ${y} v12`} />
    </g>
  )
}

function Palm() {
  return (
    <g fill={C.clay} stroke={C.clayDeep} strokeWidth="2" strokeLinejoin="round">
      <rect x="-14" y="-46" width="9" height="24" rx="4.5" />
      <rect x="-3" y="-52" width="9" height="28" rx="4.5" />
      <rect x="8" y="-48" width="9" height="26" rx="4.5" />
      <rect x="18" y="-40" width="8" height="20" rx="4" />
      <rect x="-24" y="-18" width="12" height="20" rx="6" transform="rotate(-40 -18 -8)" />
      <rect x="-16" y="-26" width="42" height="32" rx="14" />
    </g>
  )
}

export function Hands({ x, y, open = true }: { x: number; y: number; open?: boolean }) {
  const gap = open ? 34 : 16
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`translate(${-gap} 0)`}>
        <Palm />
      </g>
      <g transform={`translate(${gap} 0) scale(-1 1)`}>
        <Palm />
      </g>
    </g>
  )
}

export function Star({ x, y, r = 12 }: { x: number; y: number; r?: number }) {
  const points = Array.from({ length: 8 }, (_, index) => {
    const angle = (index / 8) * Math.PI * 2 - Math.PI / 2
    const radius = index % 2 === 0 ? r : r * 0.42
    return `${x + Math.cos(angle) * radius},${y + Math.sin(angle) * radius}`
  }).join(' ')
  return <polygon points={points} fill={C.gold} stroke={C.clayDeep} strokeWidth="2" strokeLinejoin="round" />
}

export function Cup({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 h34 v22 q0 14 -17 14 t-17 -14 z" fill={C.white} stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M34 8 h6 q8 0 8 8 t-8 8 h-6" fill="none" stroke={C.ink} strokeWidth="2.5" />
    </g>
  )
}
