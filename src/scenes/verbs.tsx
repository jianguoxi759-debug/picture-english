import { C } from './palette.ts'
import {
  Buddy,
  Bus,
  ClayPath,
  Cup,
  Frame,
  Gear,
  Ground,
  House,
  SpeedLines,
  Tree,
} from './parts.tsx'

export function GetCore() {
  return (
    <Frame>
      <Ground />
      <circle cx="62" cy="108" r="20" fill="none" stroke={C.soft} strokeWidth="3" strokeDasharray="5 6" />
      <ClayPath d="M92 108 H196" head={{ x: 196, y: 108, rotate: 0 }} />
      <Buddy x={250} y={166} />
      <circle cx="214" cy="118" r="16" fill={C.blush} stroke={C.ink} strokeWidth="2.5" />
    </Frame>
  )
}

export function GetCoffee() {
  return (
    <Frame>
      <Ground />
      <path d="M28 132 h86" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M44 132 v26 M98 132 v26" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
      <g opacity="0.35">
        <Cup x={48} y={96} />
      </g>
      <ClayPath d="M100 112 H186" head={{ x: 186, y: 112, rotate: 0 }} width={5} />
      <Buddy x={246} y={166} />
      <Cup x={196} y={92} />
    </Frame>
  )
}

export function GetHome() {
  return (
    <Frame>
      <Ground />
      <House x={196} y={166} />
      <Buddy x={70} y={166} pose="run" />
      <ClayPath d="M96 140 C 130 100, 160 120, 214 132" head={{ x: 214, y: 132, rotate: 20 }} />
    </Frame>
  )
}

export function GetAngry() {
  return (
    <Frame>
      <Ground />
      <g opacity="0.4">
        <path d="M36 78 q18 -28 36 0 q16 -24 32 4 q-10 20 -34 16 q-24 8 -34 -20 z" fill={C.blush} stroke={C.clay} strokeWidth="3" />
      </g>
      <ClayPath d="M96 84 H150" head={{ x: 150, y: 84, rotate: 0 }} width={5} />
      <Buddy x={210} y={166} mood="angry" />
      <path d="M176 92 q16 -22 30 0 q12 -16 24 4 q-8 16 -26 12 q-18 6 -28 -16 z" fill={C.blush} stroke={C.clay} strokeWidth="3" />
    </Frame>
  )
}

export function GetJoke() {
  return (
    <Frame>
      <Ground />
      <Buddy x={214} y={166} mood="smile" gaze="up" />
      <circle cx="120" cy="62" r="22" fill={C.gold} stroke={C.ink} strokeWidth="2.5" />
      <rect x="110" y="82" width="20" height="8" rx="2" fill={C.cream} stroke={C.ink} strokeWidth="2" />
      <path d="M116 90 v8 M124 90 v8" stroke={C.ink} strokeWidth="2" />
      <ClayPath d="M96 78 C 130 40, 160 70, 196 96" head={{ x: 196, y: 96, rotate: 40 }} width={5} />
    </Frame>
  )
}

export function TakeCore() {
  return (
    <Frame>
      <Ground />
      <circle cx="118" cy="104" r="18" fill={C.blush} stroke={C.ink} strokeWidth="2.5" />
      <path
        d="M150 70 C 196 58, 214 96, 188 124 C 170 144, 140 132, 132 114"
        fill="none"
        stroke={C.clay}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <ClayPath d="M146 118 H210" head={{ x: 210, y: 118, rotate: 0 }} width={5} travel={false} />
      <Buddy x={252} y={166} />
    </Frame>
  )
}

export function TakeUmbrella() {
  return (
    <Frame>
      <Ground />
      <path d="M70 108 Q112 62 154 108" fill={C.skySoft} stroke={C.ink} strokeWidth="2.5" />
      <path d="M112 108 v36" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
      <path d="M112 144 q14 0 12 12" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
      <ClayPath d="M150 120 H196" head={{ x: 196, y: 120, rotate: 0 }} width={5} />
      <Buddy x={246} y={166} />
    </Frame>
  )
}

export function TakePhoto() {
  return (
    <Frame>
      <path d="M24 150 Q70 110 110 150" fill={C.leaf} />
      <circle cx="78" cy="78" r="14" fill={C.gold} />
      <path d="M24 166 H130" stroke={C.sky} strokeWidth="8" strokeLinecap="round" />
      <rect x="176" y="58" width="96" height="78" rx="8" fill={C.ink} />
      <rect x="188" y="70" width="72" height="54" rx="4" fill={C.skySoft} />
      <path d="M196 112 Q214 96 232 112" fill={C.leaf} />
      <circle cx="206" cy="86" r="6" fill={C.gold} />
      <ClayPath d="M128 100 H176" head={{ x: 176, y: 100, rotate: 0 }} width={5} />
    </Frame>
  )
}

export function TakeBus() {
  return (
    <Frame>
      <Ground />
      <Bus x={36} y={162} />
      <Buddy x={230} y={166} pose="run" flip />
      <ClayPath d="M214 130 H168" head={{ x: 168, y: 130, rotate: 180 }} width={5} />
    </Frame>
  )
}

export function TakeHour() {
  return (
    <Frame>
      <circle cx="110" cy="100" r="52" fill={C.white} stroke={C.ink} strokeWidth="3" />
      <path d="M110 100 L110 58 A52 52 0 0 1 150 82 Z" fill={C.gold} opacity="0.45" />
      <g className="anim-float">
        <path d="M214 78 L214 46 L250 70 Z" fill={C.gold} stroke={C.clay} strokeWidth="3" strokeLinejoin="round" />
      </g>
      <ClayPath d="M156 86 H200" head={{ x: 200, y: 86, rotate: 0 }} width={5} />
      <Buddy x={276} y={176} scale={0.7} />
    </Frame>
  )
}

export function MakeCore() {
  return (
    <Frame>
      <rect x="36" y="78" width="40" height="40" rx="6" fill={C.cream} stroke={C.ink} strokeWidth="2.5" />
      <path d="M96 118 L120 72 L144 118 Z" fill={C.blush} stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <ClayPath d="M156 96 H196" head={{ x: 196, y: 96, rotate: 0 }} width={5} />
      <rect x="214" y="86" width="58" height="40" rx="3" fill={C.cream} stroke={C.ink} strokeWidth="2.5" />
      <path d="M206 86 L243 52 L280 86 Z" fill={C.blush} stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
    </Frame>
  )
}

export function MakeCake() {
  return (
    <Frame>
      <circle cx="46" cy="100" r="14" fill={C.blush} stroke={C.ink} strokeWidth="2" />
      <circle cx="86" cy="74" r="12" fill={C.gold} stroke={C.ink} strokeWidth="2" />
      <circle cx="90" cy="122" r="12" fill={C.white} stroke={C.ink} strokeWidth="2" />
      <ClayPath d="M114 100 H168" head={{ x: 168, y: 100, rotate: 0 }} width={5} />
      <rect x="186" y="108" width="86" height="28" rx="4" fill="#F0C08A" stroke={C.ink} strokeWidth="2.5" />
      <rect x="178" y="88" width="102" height="24" rx="8" fill={C.blush} stroke={C.ink} strokeWidth="2.5" />
      <circle cx="230" cy="78" r="7" fill={C.clay} />
    </Frame>
  )
}

export function MakeDecision() {
  return (
    <Frame>
      <circle cx="52" cy="70" r="10" fill={C.soft} />
      <circle cx="86" cy="118" r="10" fill={C.soft} />
      <circle cx="112" cy="78" r="10" fill={C.soft} />
      <ClayPath d="M132 96 H180" head={{ x: 180, y: 96, rotate: 0 }} width={5} />
      <circle cx="230" cy="96" r="36" fill={C.white} stroke={C.sage} strokeWidth="4" />
      <path d="M212 96 l12 14 l26 -28" fill="none" stroke={C.sage} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </Frame>
  )
}

export function MakeMoney() {
  return (
    <Frame>
      <Ground />
      <Buddy x={78} y={166} />
      <path d="M40 150 h90" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <ClayPath d="M130 110 H180" head={{ x: 180, y: 110, rotate: 0 }} width={5} />
      <circle cx="214" cy="96" r="22" fill={C.gold} stroke={C.clayDeep} strokeWidth="3" />
      <circle cx="214" cy="96" r="8" fill="none" stroke={C.clayDeep} strokeWidth="3" />
      <circle cx="248" cy="124" r="18" fill={C.gold} stroke={C.clayDeep} strokeWidth="3" />
      <circle cx="248" cy="124" r="6" fill="none" stroke={C.clayDeep} strokeWidth="3" />
    </Frame>
  )
}

export function MakeHappy() {
  return (
    <Frame>
      <path d="M40 118 v-40 l24 -8 v36" stroke={C.ink} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <circle cx="36" cy="122" r="7" fill={C.ink} />
      <circle cx="60" cy="112" r="7" fill={C.ink} />
      <circle cx="118" cy="100" r="28" fill={C.skin} stroke={C.ink} strokeWidth="2.5" opacity="0.55" />
      <path d="M106 104 h24" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
      <ClayPath d="M156 100 H188" head={{ x: 188, y: 100, rotate: 0 }} width={5} />
      <circle cx="236" cy="100" r="34" fill={C.skin} stroke={C.ink} strokeWidth="2.5" />
      <circle cx="224" cy="94" r="2.4" fill={C.ink} />
      <circle cx="248" cy="94" r="2.4" fill={C.ink} />
      <path d="M222 108 q14 14 28 0" fill="none" stroke={C.ink} strokeWidth="2.5" strokeLinecap="round" />
    </Frame>
  )
}

export function RunCore() {
  return (
    <Frame>
      <Ground />
      <SpeedLines x={108} y={112} />
      <Buddy x={176} y={166} pose="run" bob />
    </Frame>
  )
}

export function RunPark() {
  return (
    <Frame>
      <Ground />
      <Tree x={48} y={166} />
      <Tree x={276} y={166} />
      <SpeedLines x={120} y={118} />
      <Buddy x={190} y={166} pose="run" bob />
    </Frame>
  )
}

export function RunCafe() {
  return (
    <Frame>
      <Ground />
      <rect x="28" y="62" width="124" height="104" rx="8" fill={C.white} stroke={C.ink} strokeWidth="2.5" />
      <path d="M28 90 h124" stroke={C.clay} strokeWidth="10" />
      <rect x="46" y="104" width="32" height="28" rx="2" fill={C.skySoft} stroke={C.ink} strokeWidth="2" />
      <rect x="96" y="112" width="28" height="54" fill={C.cream} stroke={C.ink} strokeWidth="2" />
      <Gear x={210} y={104} />
      <Buddy x={274} y={166} scale={0.85} />
    </Frame>
  )
}

export function RunRiver() {
  return (
    <Frame>
      <rect x="36" y="36" width="58" height="128" rx="4" fill={C.cream} stroke={C.ink} strokeWidth="2.5" />
      <rect x="226" y="28" width="64" height="136" rx="4" fill={C.cream} stroke={C.ink} strokeWidth="2.5" />
      <g fill={C.skySoft} stroke={C.ink} strokeWidth="2">
        <rect x="48" y="52" width="16" height="14" />
        <rect x="70" y="80" width="16" height="14" />
        <rect x="48" y="110" width="16" height="14" />
        <rect x="242" y="48" width="18" height="16" />
        <rect x="266" y="78" width="16" height="14" />
        <rect x="242" y="112" width="18" height="16" />
      </g>
      <ClayPath d="M-8 168 C 80 130, 120 150, 160 112 C 200 74, 230 96, 332 48" width={8} />
    </Frame>
  )
}

export function RunTime() {
  return (
    <Frame>
      <path d="M108 40 h104 M108 164 h104" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <path
        d="M120 44 L200 44 L160 100 L200 160 L120 160 L160 100 Z"
        fill={C.white}
        stroke={C.ink}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M148 56 Q160 74 172 56" fill={C.gold} />
      <path d="M136 150 Q160 118 184 150 Q160 158 136 150 Z" fill={C.gold} />
      <path d="M160 74 V128" stroke={C.clay} strokeWidth="5" className="anim-dash" strokeLinecap="round" />
    </Frame>
  )
}
