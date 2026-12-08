import { C } from './palette.ts'
import {
  Buddy,
  Chair,
  ClayPath,
  Flame,
  Frame,
  Ground,
  Hands,
  House,
  Point,
  Star,
  Table,
  Tree,
  UpArrow,
} from './parts.tsx'

export function GetUpCore() {
  return (
    <Frame>
      <Ground />
      <g opacity="0.35">
        <Buddy x={92} y={158} pose="lie" />
      </g>
      <Buddy x={176} y={166} pose="rise" />
      <UpArrow x={250} y={156} h={86} />
    </Frame>
  )
}

export function GetUpBed() {
  return (
    <Frame>
      <Ground />
      <path d="M48 150 h150 v-36 h-28 v-18 h-122 z" fill="#F7E7D6" stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="48" y="96" width="28" height="22" rx="4" fill={C.white} stroke={C.ink} strokeWidth="2" />
      <Buddy x={130} y={132} pose="rise" />
      <circle cx="250" cy="58" r="22" fill={C.white} stroke={C.ink} strokeWidth="2.5" />
      <path d="M250 58 L242 74" stroke={C.clay} strokeWidth="3" strokeLinecap="round" />
      <UpArrow x={236} y={120} h={48} />
    </Frame>
  )
}

export function GetUpStretch() {
  return (
    <Frame>
      <Ground />
      <Chair x={70} y={150} />
      <Buddy x={168} y={166} pose="stretch" />
      <UpArrow x={230} y={150} h={90} />
    </Frame>
  )
}

export function GetUpWind() {
  return (
    <Frame>
      <Ground />
      <g fill="none" stroke={C.clay} strokeWidth="6" strokeLinecap="round" className="anim-dash">
        <path d="M36 146 Q78 120 70 86 Q62 52 108 36" />
        <path d="M96 154 Q150 110 138 64" />
        <path d="M150 150 Q214 100 196 42" />
      </g>
      <Tree x={260} y={166} sway />
    </Frame>
  )
}

export function GetUpCourage() {
  return (
    <Frame>
      <Ground />
      <Buddy x={128} y={166} mood="smile" gaze="up" />
      <Flame x={128} y={96} />
      <UpArrow x={210} y={150} h={80} />
    </Frame>
  )
}

export function GiveUpCore() {
  return (
    <Frame>
      <Ground />
      <Hands x={160} y={132} />
      <g className="anim-float">
        <circle cx="160" cy="62" r="16" fill={C.blush} stroke={C.ink} strokeWidth="2.5" />
      </g>
    </Frame>
  )
}

export function GiveUpKeep() {
  return (
    <Frame>
      <Ground />
      <Hands x={160} y={140} open={false} />
      <g className="anim-float">
        <circle cx="160" cy="78" r="16" fill={C.blush} stroke={C.ink} strokeWidth="2.5" />
      </g>
      <path d="M160 94 v22" stroke={C.clay} strokeWidth="3" strokeDasharray="3 5" />
    </Frame>
  )
}

export function GiveUpSmoking() {
  return (
    <Frame>
      <Ground />
      <Buddy x={96} y={166} mood="calm" />
      <Hands x={150} y={118} />
      <g className="anim-float">
        <rect x="196" y="58" width="42" height="10" rx="3" fill={C.white} stroke={C.ink} strokeWidth="2" />
        <rect x="230" y="58" width="10" height="10" fill={C.clay} />
        <path d="M240 54 q10 -18 4 -32" stroke={C.soft} strokeWidth="3" fill="none" className="anim-dash" />
      </g>
    </Frame>
  )
}

export function GiveUpSeat() {
  return (
    <Frame>
      <Ground />
      <Chair x={70} y={148} />
      <Buddy x={210} y={166} pose="run" />
      <ClayPath d="M118 120 H196" head={{ x: 196, y: 120, rotate: 0 }} width={5} />
    </Frame>
  )
}

export function GiveUpQuit() {
  return (
    <Frame>
      <Ground />
      <Buddy x={118} y={166} pose="stretch" mood="calm" />
      <Hands x={210} y={120} />
      <circle cx="210" cy="62" r="16" fill="none" stroke={C.soft} strokeWidth="3" strokeDasharray="4 5" />
    </Frame>
  )
}

export function LookUpCore() {
  return (
    <Frame>
      <Ground />
      <Buddy x={110} y={166} gaze="up" />
      <Star x={214} y={52} r={16} />
      <ClayPath d="M128 112 L204 58" head={{ x: 204, y: 58, rotate: -36 }} width={5} />
    </Frame>
  )
}

export function LookUpStars() {
  return (
    <Frame>
      <rect x="0" y="0" width="320" height="92" fill="#EFE6F4" />
      <Ground />
      <Star x={70} y={36} r={8} />
      <Star x={150} y={24} r={10} />
      <Star x={230} y={40} r={16} />
      <Buddy x={120} y={166} gaze="up" />
      <ClayPath d="M138 112 L220 48" head={{ x: 220, y: 48, rotate: -38 }} width={5} />
    </Frame>
  )
}

export function LookUpWord() {
  return (
    <Frame>
      <path d="M70 48 h90 v112 H70 z" fill={C.white} stroke={C.ink} strokeWidth="2.5" />
      <path d="M160 48 h96 v112 H160 z" fill="#FFF6EC" stroke={C.ink} strokeWidth="2.5" />
      <g stroke={C.soft} strokeWidth="3" strokeLinecap="round">
        <path d="M84 70 h60" />
        <path d="M84 90 h54" />
        <path d="M84 130 h48" />
        <path d="M176 78 h64" />
        <path d="M176 118 h58" />
        <path d="M176 138 h40" />
      </g>
      <rect x="172" y="92" width="70" height="12" rx="3" fill={C.clay} />
      <Buddy x={46} y={170} gaze="up" scale={0.9} />
      <ClayPath d="M62 120 L176 98" head={{ x: 176, y: 98, rotate: -12 }} width={5} travel={false} />
    </Frame>
  )
}

export function LookUpChart() {
  return (
    <Frame>
      <path d="M56 164 V40 M56 164 H280" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
      <ClayPath d="M72 146 C 120 140, 160 86, 236 46" head={{ x: 236, y: 46, rotate: -32 }} />
      <Buddy x={270} y={176} gaze="up" scale={0.72} />
    </Frame>
  )
}

export function LookUpTeacher() {
  return (
    <Frame>
      <Ground />
      <Buddy x={78} y={166} scale={0.78} gaze="up" />
      <Buddy x={210} y={166} scale={1.28} mood="smile" />
      <ClayPath d="M96 124 L176 92" head={{ x: 176, y: 92, rotate: -22 }} width={5} travel={false} />
    </Frame>
  )
}

export function ComeOverCore() {
  return (
    <Frame>
      <Ground />
      <House x={28} y={166} />
      <Buddy x={250} y={166} />
      <ClayPath d="M236 146 C 200 36, 120 40, 86 128" head={{ x: 86, y: 128, rotate: 130 }} />
    </Frame>
  )
}

export function ComeOverDinner() {
  return (
    <Frame>
      <Ground />
      <Table x={36} y={148} w={120} />
      <ellipse cx="78" cy="140" rx="14" ry="5" fill={C.cream} stroke={C.ink} strokeWidth="2" />
      <ellipse cx="118" cy="140" rx="14" ry="5" fill={C.cream} stroke={C.ink} strokeWidth="2" />
      <Buddy x={250} y={166} />
      <ClayPath d="M236 140 C 190 48, 120 70, 92 120" head={{ x: 92, y: 120, rotate: 120 }} />
    </Frame>
  )
}

export function ComeOverHere() {
  return (
    <Frame>
      <Ground />
      <Buddy x={64} y={166} pose="stretch" />
      <Point x={130} y={150} />
      <Buddy x={250} y={166} scale={0.8} />
      <ClayPath d="M230 140 C 200 70, 160 70, 136 140" head={{ x: 136, y: 140, rotate: 80 }} />
    </Frame>
  )
}

export function ComeOverFeeling() {
  return (
    <Frame>
      <Ground />
      <Buddy x={150} y={166} mood="calm" />
      <path
        d="M300 48 C 236 18, 176 46, 150 86 C 132 116, 168 132, 210 112 C 250 78, 280 96, 308 78 Z"
        fill="#F8D7C4"
      />
      <ClayPath d="M292 58 C 230 24, 176 40, 142 92" head={{ x: 142, y: 92, rotate: 110 }} width={5} />
    </Frame>
  )
}

export function ComeOverRadio() {
  return (
    <Frame>
      <Ground />
      <rect x="150" y="78" width="120" height="72" rx="12" fill={C.white} stroke={C.ink} strokeWidth="2.5" />
      <circle cx="188" cy="114" r="18" fill={C.cream} stroke={C.ink} strokeWidth="2.5" />
      <circle cx="232" cy="114" r="8" fill={C.ink} />
      <path d="M196 78 v-26" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
      <ClayPath d="M28 70 C 70 28, 110 48, 190 54" head={{ x: 190, y: 54, rotate: 10 }} />
    </Frame>
  )
}
