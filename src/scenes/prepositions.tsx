import { C } from './palette.ts'
import {
  Buddy,
  ClayPath,
  Contact,
  Cup,
  Flag,
  Frame,
  Gap,
  Ground,
  MiniHead,
  Point,
  Shadow,
  Table,
  Tree,
  Wall,
} from './parts.tsx'

const ink = { stroke: C.ink, strokeWidth: 2.5, strokeLinecap: 'round' as const, fill: 'none' as const }

export function OnCore() {
  return (
    <Frame>
      <Ground />
      <Shadow cx={160} cy={158} rx={36} />
      <path d="M64 148 h192" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
      <circle cx="160" cy="108" r="30" fill={C.blush} stroke={C.ink} strokeWidth="2.5" />
      <Contact x={160} y={142} w={36} />
    </Frame>
  )
}

export function OnCup() {
  return (
    <Frame>
      <Ground />
      <path d="M48 132 h150" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M70 132 v28 M176 132 v28" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
      <Cup x={92} y={92} />
      <Contact x={110} y={128} w={40} />
    </Frame>
  )
}

export function OnPhoto() {
  return (
    <Frame>
      <rect x="168" y="28" width="112" height="150" rx="6" fill="#EFE2D2" stroke={C.ink} strokeWidth="2.5" />
      <rect x="190" y="52" width="68" height="78" rx="4" fill={C.white} stroke={C.ink} strokeWidth="2.5" />
      <path d="M202 108 l16 -22 l12 16 l8 -8 l16 22 z" fill={C.leaf} />
      <circle cx="214" cy="74" r="6" fill={C.gold} />
      <Contact x={190} y={90} w={10} />
      <Contact x={190} y={112} w={10} />
    </Frame>
  )
}

export function OnPhone() {
  return (
    <Frame>
      <Ground />
      <Buddy x={132} y={166} mood="calm" />
      <rect x="146" y="96" width="16" height="28" rx="4" fill={C.ink} />
      <ClayPath d="M168 104 C 210 80, 230 120, 268 96" head={{ x: 268, y: 96, rotate: 20 }} width={5} />
    </Frame>
  )
}

export function OnNews() {
  return (
    <Frame>
      <Ground />
      <rect x="78" y="48" width="164" height="100" rx="12" fill={C.ink} />
      <rect x="92" y="60" width="136" height="76" rx="6" fill={C.skySoft} stroke={C.clay} strokeWidth="5" />
      <path d="M146 82 l28 16 l-28 16 z" fill={C.clay} />
      <path d="M140 148 h40" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
    </Frame>
  )
}

export function InCore() {
  return (
    <Frame>
      <rect x="78" y="42" width="164" height="116" rx="22" fill="#FFF6EC" stroke={C.clay} strokeWidth="6" />
      <circle cx="160" cy="100" r="18" fill={C.leaf} className="anim-bob" />
    </Frame>
  )
}

export function InKeys() {
  return (
    <Frame>
      <path
        d="M108 70 h104 l16 28 v62 h-136 v-62 z"
        fill="#FFF6EC"
        stroke={C.clay}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="M140 70 v-16 h40 v16" {...ink} />
      <g transform="translate(148 112)" stroke={C.ink} strokeWidth="3" fill="none" strokeLinecap="round">
        <circle cx="0" cy="0" r="10" />
        <path d="M10 0 h28 l4 6 h-8 v8 h-6 v-8" />
      </g>
    </Frame>
  )
}

export function InKitchen() {
  return (
    <Frame>
      <rect x="48" y="36" width="224" height="132" rx="14" fill="#FFF6EC" stroke={C.clay} strokeWidth="6" />
      <path d="M64 140 h192" stroke={C.line} strokeWidth="3" />
      <rect x="188" y="56" width="58" height="42" rx="3" fill={C.skySoft} stroke={C.ink} strokeWidth="2.5" />
      <path d="M217 56 v42 M188 77 h58" stroke={C.ink} strokeWidth="2" />
      <Buddy x={120} y={140} />
    </Frame>
  )
}

export function InTrouble() {
  return (
    <Frame>
      <path
        d="M70 86 Q58 42 108 50 Q128 24 162 46 Q206 22 226 58 Q272 54 258 98 Q278 140 220 148 Q176 176 124 154 Q62 164 58 122 Q36 104 70 86 Z"
        fill="#FFF6EC"
        stroke={C.clay}
        strokeWidth="6"
      />
      <Buddy x={158} y={132} mood="think" />
    </Frame>
  )
}

export function InMorning() {
  return (
    <Frame>
      <path d="M54 146 Q160 36 266 146" fill="#FFF6EC" stroke={C.clay} strokeWidth="6" />
      <path d="M54 146 H266" stroke={C.clay} strokeWidth="3" strokeDasharray="7 8" />
      <circle cx="160" cy="108" r="24" fill={C.gold} />
      <g stroke={C.gold} strokeWidth="3" strokeLinecap="round">
        <path d="M160 70 v-12 M196 84 l8 -8 M124 84 l-8 -8" />
      </g>
    </Frame>
  )
}

export function AtCore() {
  return (
    <Frame>
      <Ground />
      <path d="M160 92 V146" stroke={C.clay} strokeWidth="7" strokeLinecap="round" />
      <circle cx="160" cy="68" r="28" fill={C.clay} />
      <circle cx="160" cy="68" r="10" fill={C.white} />
      <Point x={160} y={154} />
    </Frame>
  )
}

export function AtDoor() {
  return (
    <Frame>
      <Ground />
      <path d="M118 48 h84 v112" stroke={C.ink} strokeWidth="4" fill="none" strokeLinejoin="round" />
      <rect x="130" y="60" width="52" height="96" rx="2" fill={C.cream} stroke={C.ink} strokeWidth="2.5" />
      <circle cx="172" cy="112" r="3" fill={C.ink} />
      <Buddy x={168} y={166} />
      <Point x={168} y={164} />
    </Frame>
  )
}

export function AtSeven() {
  return (
    <Frame>
      <circle cx="160" cy="100" r="62" fill={C.white} stroke={C.ink} strokeWidth="3" />
      <circle cx="160" cy="100" r="4" fill={C.ink} />
      <path d="M160 48 v8 M160 144 v8 M108 100 h8 M204 100 h8" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
      <path d="M160 100 L142 128" stroke={C.clay} strokeWidth="5" strokeLinecap="round" />
      <Point x={142} y={128} />
    </Frame>
  )
}

export function AtBird() {
  return (
    <Frame>
      <Ground />
      <Buddy x={96} y={166} gaze="up" />
      <g transform="translate(196 62)" fill="none" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round">
        <path d="M0 10 q16 -22 32 0" />
        <path d="M28 8 q14 -16 26 2" />
      </g>
      <circle cx="246" cy="66" r="3" fill={C.ink} />
      <ClayPath d="M112 112 L236 66" head={{ x: 236, y: 66, rotate: -20 }} width={5} travel={false} />
      <Point x={246} y={66} />
    </Frame>
  )
}

export function AtStop() {
  return (
    <Frame>
      <Ground />
      <path d="M196 166 V48" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
      <rect x="176" y="48" width="64" height="28" rx="6" fill={C.gold} stroke={C.ink} strokeWidth="2.5" />
      <Buddy x={132} y={166} />
      <Point x={132} y={164} />
    </Frame>
  )
}

export function OverCore() {
  return (
    <Frame>
      <Ground />
      <Shadow cx={160} cy={162} rx={40} />
      <rect x="122" y="112" width="76" height="50" rx="12" fill={C.cream} stroke={C.ink} strokeWidth="2.5" />
      <ClayPath d="M42 150 C 96 28, 224 28, 278 150" head={{ x: 278, y: 150, rotate: 78 }} />
    </Frame>
  )
}

export function OverJump() {
  return (
    <Frame>
      <Ground />
      <Wall x={138} y={104} w={44} h={64} />
      <ClayPath d="M32 156 C 88 72, 150 24, 236 86 C 268 118, 270 142, 262 152" head={{ x: 262, y: 152, rotate: 100 }} />
      <Buddy x={160} y={116} pose="jump" />
    </Frame>
  )
}

export function OverMeeting() {
  return (
    <Frame>
      <Ground />
      <Table x={78} y={150} w={164} />
      <MiniHead x={118} y={124} />
      <MiniHead x={160} y={112} />
      <MiniHead x={206} y={124} />
      <Flag x={262} y={96} />
      <ClayPath d="M28 78 C 90 36, 180 36, 252 70" head={{ x: 252, y: 70, rotate: 40 }} />
    </Frame>
  )
}

export function OverThink() {
  return (
    <Frame>
      <circle cx="214" cy="132" r="46" fill={C.skin} stroke={C.ink} strokeWidth="3" />
      <path d="M176 116 Q214 78 252 116" fill={C.hair} />
      <circle cx="200" cy="126" r="2.5" fill={C.ink} />
      <circle cx="228" cy="126" r="2.5" fill={C.ink} />
      <path d="M206 140 q8 6 16 0" fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
      <circle cx="162" cy="96" r="6" fill={C.white} stroke={C.ink} strokeWidth="2" />
      <circle cx="140" cy="74" r="9" fill={C.white} stroke={C.ink} strokeWidth="2" />
      <rect x="28" y="24" width="132" height="82" rx="30" fill={C.white} stroke={C.ink} strokeWidth="2.5" />
      <g className="anim-flip">
        <rect x="68" y="48" width="48" height="32" rx="5" fill={C.cream} stroke={C.ink} strokeWidth="2" />
        <path d="M78 60 h28 M78 70 h18" stroke={C.soft} strokeWidth="2" strokeLinecap="round" />
      </g>
      <ClayPath d="M48 78 C 74 36, 118 36, 142 78" width={5} />
    </Frame>
  )
}

export function OverWorld() {
  return (
    <Frame>
      <circle cx="160" cy="102" r="58" fill={C.skySoft} stroke={C.sky} strokeWidth="3" />
      <ellipse cx="160" cy="102" rx="24" ry="58" fill="none" stroke={C.sky} strokeWidth="2" />
      <path d="M108 102 h104 M118 80 h84 M118 124 h84" stroke={C.sky} strokeWidth="2" />
      <ClayPath d="M62 118 C 100 16, 220 16, 258 118" head={{ x: 258, y: 118, rotate: 70 }} />
      <ClayPath d="M78 86 C 120 150, 210 150, 246 92" travel={false} width={5} />
    </Frame>
  )
}

export function ThroughCore() {
  return (
    <Frame>
      <rect x="104" y="62" width="112" height="76" rx="38" fill="#EFE3D4" stroke={C.ink} strokeWidth="3" />
      <ellipse cx="104" cy="100" rx="16" ry="38" fill="#E4D3BE" stroke={C.ink} strokeWidth="3" />
      <ellipse cx="216" cy="100" rx="16" ry="38" fill="#F7EDE2" stroke={C.ink} strokeWidth="3" />
      <ClayPath d="M28 100 H292" head={{ x: 292, y: 100, rotate: 0 }} />
    </Frame>
  )
}

export function ThroughPark() {
  return (
    <Frame>
      <Ground />
      <Tree x={64} y={166} />
      <Tree x={256} y={166} />
      <Buddy x={160} y={166} pose="run" />
      <ClayPath d="M16 150 H304" head={{ x: 304, y: 150, rotate: 0 }} />
    </Frame>
  )
}

export function ThroughGlass() {
  return (
    <Frame>
      <Ground />
      <Buddy x={58} y={166} gaze="up" />
      <rect x="118" y="42" width="92" height="110" rx="4" fill={C.skySoft} stroke={C.ink} strokeWidth="3" />
      <path d="M164 42 v110 M118 97 h92" stroke={C.ink} strokeWidth="3" />
      <Tree x={262} y={160} />
      <ClayPath d="M78 112 H250" head={{ x: 250, y: 112, rotate: 0 }} width={5} />
    </Frame>
  )
}

export function ThroughLetter() {
  return (
    <Frame>
      <rect x="86" y="28" width="148" height="146" rx="8" fill={C.white} stroke={C.ink} strokeWidth="2.5" />
      <g stroke={C.soft} strokeWidth="3" strokeLinecap="round">
        <path d="M104 58 h112" />
        <path d="M104 78 h100" />
        <path d="M104 98 h108" />
        <path d="M104 118 h90" />
        <path d="M104 138 h70" />
      </g>
      <ClayPath d="M120 46 C 150 70, 170 110, 150 156" head={{ x: 150, y: 156, rotate: 80 }} width={5} />
    </Frame>
  )
}

export function ThroughWeek() {
  return (
    <Frame>
      <Ground />
      {[0, 1, 2, 3, 4].map((index) => (
        <rect
          key={index}
          x={36 + index * 54}
          y={78}
          width={40}
          height={52}
          rx={8}
          fill={index === 2 ? C.gold : C.cream}
          stroke={C.ink}
          strokeWidth="2.5"
        />
      ))}
      <ClayPath d="M16 104 H306" head={{ x: 306, y: 104, rotate: 0 }} />
    </Frame>
  )
}

export function OffCore() {
  return (
    <Frame>
      <Ground />
      <path d="M70 150 h180" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
      <g className="anim-float">
        <circle cx="160" cy="78" r="26" fill={C.blush} stroke={C.ink} strokeWidth="2.5" />
      </g>
      <path d="M148 118 v16 M172 118 v16" stroke={C.soft} strokeWidth="3" strokeLinecap="round" strokeDasharray="3 5" />
      <Gap x={160} y={112} />
    </Frame>
  )
}

export function OffShoes() {
  return (
    <Frame>
      <Ground />
      <path d="M70 150 h70" stroke={C.soft} strokeWidth="8" strokeLinecap="round" strokeDasharray="2 10" />
      <g className="anim-float">
        <path d="M150 118 h62 q16 0 16 14 v6 h-86 v-8 q0 -12 8 -12 z" fill={C.blush} stroke={C.ink} strokeWidth="2.5" />
      </g>
      <Gap x={168} y={132} />
    </Frame>
  )
}

export function OffLights() {
  return (
    <Frame>
      <circle cx="150" cy="88" r="32" fill={C.white} stroke={C.ink} strokeWidth="3" />
      <path d="M138 84 h24 M150 72 v24" stroke={C.soft} strokeWidth="3" strokeLinecap="round" />
      <rect x="136" y="118" width="28" height="14" rx="3" fill={C.cream} stroke={C.ink} strokeWidth="2.5" />
      <g stroke={C.clay} strokeWidth="4" strokeLinecap="round" opacity="0.9">
        <path d="M214 52 l16 -16" />
        <path d="M226 78 h22" />
        <path d="M214 104 l16 16" />
      </g>
      <Gap x={196} y={78} />
    </Frame>
  )
}

export function OffBus() {
  return (
    <Frame>
      <Ground />
      <g>
        <rect x="36" y="96" width="140" height="58" rx="12" fill={C.white} stroke={C.ink} strokeWidth="2.5" />
        <rect x="52" y="108" width="34" height="20" rx="3" fill={C.skySoft} stroke={C.ink} strokeWidth="2" />
        <path d="M150 108 v36" stroke={C.ink} strokeWidth="2.5" />
        <circle cx="70" cy="158" r="8" fill={C.ink} />
        <circle cx="132" cy="158" r="8" fill={C.ink} />
      </g>
      <Buddy x={230} y={166} pose="run" flip />
      <ClayPath d="M168 130 C 190 150, 200 120, 236 112" head={{ x: 236, y: 112, rotate: -20 }} width={5} />
    </Frame>
  )
}

export function OffSale() {
  return (
    <Frame>
      <path d="M118 36 h8" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
      <circle cx="122" cy="28" r="5" fill="none" stroke={C.ink} strokeWidth="2.5" />
      <rect x="96" y="40" width="88" height="100" rx="8" fill={C.white} stroke={C.ink} strokeWidth="2.5" />
      <path d="M116 78 h48 M116 98 h32" stroke={C.soft} strokeWidth="4" strokeLinecap="round" />
      <g className="anim-float">
        <path d="M168 118 l36 10 l-8 28 l-36 -6 z" fill={C.gold} stroke={C.clay} strokeWidth="3" />
      </g>
      <Gap x={176} y={124} />
    </Frame>
  )
}
