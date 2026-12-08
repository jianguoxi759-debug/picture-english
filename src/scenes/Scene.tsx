import { sceneFor } from '../data/words.ts'
import type { Glyph } from './glyphs.ts'
import { C } from './palette.ts'
import {
  Buddy,
  Bus,
  Chair,
  ClayPath,
  Contact,
  Cup,
  Flag,
  Flame,
  Frame,
  Gap,
  Gear,
  Ground,
  Hands,
  House,
  MiniHead,
  Point,
  SpeedLines,
  Star,
  Table,
  Tree,
  UpArrow,
  Wall,
} from './parts.tsx'

function DownArrow({ x, y, h = 72 }: { x: number; y: number; h?: number }) {
  const bottom = y + h
  return (
    <g stroke={C.clay} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${x} ${y} V${bottom}`} className="anim-draw" />
      <path d={`M${x - 9} ${bottom - 14} L${x} ${bottom + 2} L${x + 9} ${bottom - 14}`} />
    </g>
  )
}

function Draw({ glyph }: { glyph: Glyph }) {
  switch (glyph.t) {
    case 'ground':
      return <Ground />
    case 'buddy': {
      const figure = (
        <Buddy
          x={glyph.x}
          y={glyph.y}
          pose={glyph.pose}
          mood={glyph.mood}
          gaze={glyph.gaze}
          scale={glyph.scale}
          flip={glyph.flip}
          bob={glyph.bob}
        />
      )
      return glyph.fade ? <g opacity="0.35">{figure}</g> : figure
    }
    case 'block':
      return <rect x={glyph.x} y={glyph.y} width={glyph.w} height={glyph.h} rx="12" fill={C.cream} stroke={C.ink} strokeWidth="2.5" />
    case 'ball':
      return (
        <g className={glyph.float ? 'anim-float' : undefined} opacity={glyph.fade ? 0.35 : 1}>
          <circle cx={glyph.x} cy={glyph.y} r={glyph.r ?? 18} fill={C.blush} stroke={C.ink} strokeWidth="2.5" />
        </g>
      )
    case 'bar':
      return <path d={`M${glyph.x} ${glyph.y} h${glyph.w}`} stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
    case 'arc':
      return (
        <ClayPath
          d={glyph.d}
          width={glyph.sw ?? 7}
          head={glyph.ax === undefined ? undefined : { x: glyph.ax, y: glyph.ay ?? 0, rotate: glyph.ar ?? 0 }}
        />
      )
    case 'arrow': {
      const angle = (Math.atan2(glyph.y2 - glyph.y1, glyph.x2 - glyph.x1) * 180) / Math.PI
      return (
        <ClayPath
          d={`M${glyph.x1} ${glyph.y1} L${glyph.x2} ${glyph.y2}`}
          width={glyph.sw ?? 6}
          head={{ x: glyph.x2, y: glyph.y2, rotate: angle }}
        />
      )
    }
    case 'up':
      return <UpArrow x={glyph.x} y={glyph.y} h={glyph.h} />
    case 'down':
      return <DownArrow x={glyph.x} y={glyph.y} h={glyph.h} />
    case 'contact':
      return <Contact x={glyph.x} y={glyph.y} />
    case 'point':
      return <Point x={glyph.x} y={glyph.y} />
    case 'gap':
      return <Gap x={glyph.x} y={glyph.y} />
    case 'box':
      return <rect x={glyph.x} y={glyph.y} width={glyph.w} height={glyph.h} rx="18" fill="#FFF6EC" stroke={C.clay} strokeWidth="6" />
    case 'wall':
      return <Wall x={glyph.x} y={glyph.y} w={glyph.w} h={glyph.h} />
    case 'house':
      return <House x={glyph.x} y={glyph.y} />
    case 'tree':
      return <Tree x={glyph.x} y={glyph.y} />
    case 'table':
      return <Table x={glyph.x} y={glyph.y} w={glyph.w} />
    case 'cup':
      return (
        <g opacity={glyph.fade ? 0.35 : 1}>
          <Cup x={glyph.x} y={glyph.y} />
        </g>
      )
    case 'hands':
      return <Hands x={glyph.x} y={glyph.y} open={glyph.open} />
    case 'star':
      return <Star x={glyph.x} y={glyph.y} />
    case 'clock':
      return (
        <g>
          <circle cx={glyph.x} cy={glyph.y} r="46" fill={C.white} stroke={C.ink} strokeWidth="3" />
          <path d={`M${glyph.x} ${glyph.y} L${glyph.hx} ${glyph.hy}`} stroke={C.clay} strokeWidth="5" strokeLinecap="round" />
          <Point x={glyph.hx} y={glyph.hy} />
        </g>
      )
    case 'globe':
      return (
        <g>
          <circle cx={glyph.x} cy={glyph.y} r="52" fill={C.skySoft} stroke={C.sky} strokeWidth="3" />
          <ellipse cx={glyph.x} cy={glyph.y} rx="22" ry="52" fill="none" stroke={C.sky} strokeWidth="2" />
          <path d={`M${glyph.x - 46} ${glyph.y} h92`} stroke={C.sky} strokeWidth="2" />
        </g>
      )
    case 'door':
      return (
        <g>
          <path d={`M${glyph.x} ${glyph.y - 112} h78 v112`} fill="none" stroke={C.ink} strokeWidth="4" />
          <rect x={glyph.x + 12} y={glyph.y - 100} width="48" height="92" rx="2" fill={C.cream} stroke={C.ink} strokeWidth="2.5" />
        </g>
      )
    case 'book':
      return (
        <g>
          <path d={`M${glyph.x} ${glyph.y} h78 v96 h-78 z`} fill={C.white} stroke={C.ink} strokeWidth="2.5" />
          <path d={`M${glyph.x + 78} ${glyph.y} h78 v96 h-78 z`} fill="#FFF6EC" stroke={C.ink} strokeWidth="2.5" />
          <path d={`M${glyph.x + 12} ${glyph.y + 22} h52 M${glyph.x + 90} ${glyph.y + 22} h52`} stroke={C.soft} strokeWidth="3" strokeLinecap="round" />
        </g>
      )
    case 'phone':
      return <rect x={glyph.x} y={glyph.y} width="16" height="28" rx="4" fill={C.ink} />
    case 'bus':
      return <Bus x={glyph.x} y={glyph.y} />
    case 'bulb':
      return (
        <g>
          <circle cx={glyph.x} cy={glyph.y} r="26" fill={glyph.on ? C.gold : C.white} stroke={C.ink} strokeWidth="3" />
          <rect x={glyph.x - 10} y={glyph.y + 24} width="20" height="12" rx="2" fill={C.cream} stroke={C.ink} strokeWidth="2" />
          {glyph.on ? (
            <g stroke={C.clay} strokeWidth="3" strokeLinecap="round">
              <path d={`M${glyph.x} ${glyph.y - 40} v-12`} />
              <path d={`M${glyph.x + 28} ${glyph.y - 24} l10 -8`} />
              <path d={`M${glyph.x - 28} ${glyph.y - 24} l-10 -8`} />
            </g>
          ) : (
            <Gap x={glyph.x + 40} y={glyph.y} />
          )}
        </g>
      )
    case 'gear':
      return <Gear x={glyph.x} y={glyph.y} />
    case 'flame':
      return <Flame x={glyph.x} y={glyph.y} />
    case 'speed':
      return <SpeedLines x={glyph.x} y={glyph.y} />
    case 'flag':
      return <Flag x={glyph.x} y={glyph.y} />
    case 'chair':
      return <Chair x={glyph.x} y={glyph.y} />
    case 'bed':
      return (
        <g>
          <path d={`M${glyph.x} ${glyph.y} h132 v-30 h-24 v-16 h-108 z`} fill="#F7E7D6" stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x={glyph.x + 6} y={glyph.y - 44} width="26" height="16" rx="4" fill={C.white} stroke={C.ink} strokeWidth="2" />
        </g>
      )
    case 'sun':
      return <circle cx={glyph.x} cy={glyph.y} r="22" fill={C.gold} />
    case 'coin':
      return (
        <g>
          <circle cx={glyph.x} cy={glyph.y} r="16" fill={C.gold} stroke={C.clayDeep} strokeWidth="3" />
          <circle cx={glyph.x} cy={glyph.y} r="6" fill="none" stroke={C.clayDeep} strokeWidth="2" />
        </g>
      )
    case 'face': {
      const mood = glyph.mood ?? 'smile'
      return (
        <g>
          <circle cx={glyph.x} cy={glyph.y} r={glyph.r ?? 28} fill={C.skin} stroke={C.ink} strokeWidth="2.5" />
          <circle cx={glyph.x - 8} cy={glyph.y - 4} r="2" fill={C.ink} />
          <circle cx={glyph.x + 8} cy={glyph.y - 4} r="2" fill={C.ink} />
          {mood === 'smile' ? (
            <path d={`M${glyph.x - 10} ${glyph.y + 8} q10 10 20 0`} fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
          ) : null}
          {mood === 'calm' ? <path d={`M${glyph.x - 8} ${glyph.y + 8} h16`} stroke={C.ink} strokeWidth="2" strokeLinecap="round" /> : null}
          {mood === 'angry' ? (
            <path d={`M${glyph.x - 8} ${glyph.y + 10} q8 -8 16 0`} fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
          ) : null}
        </g>
      )
    }
    case 'mini':
      return <MiniHead x={glyph.x} y={glyph.y} />
    case 'bubble':
      return <rect x={glyph.x} y={glyph.y} width={glyph.w} height={glyph.h} rx="28" fill={C.white} stroke={C.ink} strokeWidth="2.5" />
    case 'card':
      return (
        <g className="anim-flip">
          <rect x={glyph.x} y={glyph.y} width="44" height="30" rx="4" fill={C.cream} stroke={C.ink} strokeWidth="2" />
          <path d={`M${glyph.x + 8} ${glyph.y + 12} h28 M${glyph.x + 8} ${glyph.y + 20} h16`} stroke={C.soft} strokeWidth="2" strokeLinecap="round" />
        </g>
      )
    case 'check':
      return (
        <g>
          <circle cx={glyph.x} cy={glyph.y} r="28" fill={C.white} stroke={C.sage} strokeWidth="4" />
          <path d={`M${glyph.x - 14} ${glyph.y} l10 12 l18 -22`} fill="none" stroke={C.sage} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )
    case 'dots':
      return (
        <g>
          <circle cx={glyph.x} cy={glyph.y} r="8" fill={C.soft} />
          <circle cx={glyph.x + 28} cy={glyph.y + 16} r="8" fill={C.soft} />
          <circle cx={glyph.x + 56} cy={glyph.y} r="8" fill={C.clay} />
        </g>
      )
    case 'screen':
      return (
        <g>
          <rect x={glyph.x} y={glyph.y} width="150" height="92" rx="12" fill={C.ink} />
          <rect x={glyph.x + 12} y={glyph.y + 12} width="126" height="68" rx="6" fill={glyph.on ? C.skySoft : '#E7D8C6'} stroke={glyph.on ? C.clay : C.soft} strokeWidth="5" />
        </g>
      )
    case 'bag':
      return (
        <g>
          <path d={`M${glyph.x + 28} ${glyph.y} h36 v-14 h-36 z`} fill="none" stroke={C.ink} strokeWidth="3" />
          <path d={`M${glyph.x} ${glyph.y} h92 l14 26 v52 h-120 v-52 z`} fill="#FFF6EC" stroke={C.clay} strokeWidth="5" strokeLinejoin="round" />
        </g>
      )
    case 'key':
      return (
        <g transform={`translate(${glyph.x} ${glyph.y})`} fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round">
          <circle cx="0" cy="0" r="10" />
          <path d="M10 0 h28 l4 6 h-8" />
        </g>
      )
    case 'cloud':
      return <ellipse cx={glyph.x} cy={glyph.y} rx="40" ry="20" fill={C.blush} stroke={C.clay} strokeWidth="3" />
    case 'pin':
      return (
        <g>
          <circle cx={glyph.x} cy={glyph.y - 78} r="24" fill={C.clay} />
          <circle cx={glyph.x} cy={glyph.y - 78} r="8" fill={C.white} />
          <path d={`M${glyph.x} ${glyph.y - 52} V${glyph.y - 16}`} stroke={C.clay} strokeWidth="7" strokeLinecap="round" />
          <Point x={glyph.x} y={glyph.y} />
        </g>
      )
    case 'ring': {
      const r = glyph.r ?? 48
      const d = `M${glyph.x - r} ${glyph.y} A ${r} ${r} 0 1 1 ${glyph.x + r} ${glyph.y} A ${r} ${r} 0 1 1 ${glyph.x - r} ${glyph.y}`
      return <ClayPath d={d} width={6} head={{ x: glyph.x - r, y: glyph.y, rotate: 90 }} />
    }
    case 'hat':
      return (
        <g>
          <path d={`M${glyph.x - 18} ${glyph.y} q18 -26 36 0`} fill={C.clay} />
          <path d={`M${glyph.x - 30} ${glyph.y} h60`} stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
        </g>
      )
    case 'bin':
      return (
        <g>
          <path d={`M${glyph.x} ${glyph.y} h50 l-6 40 h-38 z`} fill={C.cream} stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
          <path d={`M${glyph.x - 6} ${glyph.y} h62`} stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
        </g>
      )
    case 'bars':
      return (
        <g>
          {[0, 1, 2].map((index) => (
            <rect
              key={index}
              x={glyph.x + index * 22}
              y={glyph.y - (index + 1) * 22}
              width="14"
              height={(index + 1) * 22}
              rx="3"
              fill={index < glyph.level ? C.clay : C.cream}
              stroke={C.ink}
              strokeWidth="2"
            />
          ))}
        </g>
      )
    case 'path':
      return <path d={glyph.d} fill="none" stroke={C.clay} strokeWidth="7" strokeLinecap="round" className="anim-draw" />
    default: {
      const leftover: never = glyph
      return leftover
    }
  }
}

export function Scene({ wordId, variant }: { wordId: string; variant: string }) {
  const glyphs = sceneFor(wordId, variant)
  if (!glyphs) return null
  return (
    <Frame>
      {glyphs.map((glyph, index) => (
        <Draw key={index} glyph={glyph} />
      ))}
    </Frame>
  )
}
