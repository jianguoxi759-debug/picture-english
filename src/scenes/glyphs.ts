export type Pose = 'stand' | 'sit' | 'jump' | 'run' | 'rise' | 'lie' | 'stretch'
export type Mood = 'smile' | 'calm' | 'angry' | 'think'
export type Gaze = 'mid' | 'up' | 'down'

export type Glyph =
  | { t: 'ground' }
  | { t: 'buddy'; x: number; y: number; pose?: Pose; mood?: Mood; gaze?: Gaze; scale?: number; flip?: boolean; bob?: boolean; fade?: boolean }
  | { t: 'block'; x: number; y: number; w: number; h: number }
  | { t: 'ball'; x: number; y: number; r?: number; float?: boolean; fade?: boolean }
  | { t: 'bar'; x: number; y: number; w: number }
  | { t: 'arc'; d: string; ax?: number; ay?: number; ar?: number; sw?: number }
  | { t: 'arrow'; x1: number; y1: number; x2: number; y2: number; sw?: number }
  | { t: 'up'; x: number; y: number; h?: number }
  | { t: 'down'; x: number; y: number; h?: number }
  | { t: 'contact'; x: number; y: number }
  | { t: 'point'; x: number; y: number }
  | { t: 'gap'; x: number; y: number }
  | { t: 'box'; x: number; y: number; w: number; h: number }
  | { t: 'wall'; x: number; y: number; w?: number; h?: number }
  | { t: 'house'; x: number; y: number }
  | { t: 'tree'; x: number; y: number }
  | { t: 'table'; x: number; y: number; w?: number }
  | { t: 'cup'; x: number; y: number; fade?: boolean }
  | { t: 'hands'; x: number; y: number; open?: boolean }
  | { t: 'star'; x: number; y: number }
  | { t: 'clock'; x: number; y: number; hx: number; hy: number }
  | { t: 'globe'; x: number; y: number }
  | { t: 'door'; x: number; y: number }
  | { t: 'book'; x: number; y: number }
  | { t: 'phone'; x: number; y: number }
  | { t: 'bus'; x: number; y: number }
  | { t: 'bulb'; x: number; y: number; on?: boolean }
  | { t: 'gear'; x: number; y: number }
  | { t: 'flame'; x: number; y: number }
  | { t: 'speed'; x: number; y: number }
  | { t: 'flag'; x: number; y: number }
  | { t: 'chair'; x: number; y: number }
  | { t: 'bed'; x: number; y: number }
  | { t: 'sun'; x: number; y: number }
  | { t: 'coin'; x: number; y: number }
  | { t: 'face'; x: number; y: number; mood?: 'smile' | 'calm' | 'angry'; r?: number }
  | { t: 'mini'; x: number; y: number }
  | { t: 'bubble'; x: number; y: number; w: number; h: number }
  | { t: 'card'; x: number; y: number }
  | { t: 'check'; x: number; y: number }
  | { t: 'dots'; x: number; y: number }
  | { t: 'screen'; x: number; y: number; on?: boolean }
  | { t: 'bag'; x: number; y: number }
  | { t: 'key'; x: number; y: number }
  | { t: 'cloud'; x: number; y: number }
  | { t: 'pin'; x: number; y: number }
  | { t: 'ring'; x: number; y: number; r?: number }
  | { t: 'hat'; x: number; y: number }
  | { t: 'bin'; x: number; y: number }
  | { t: 'bars'; x: number; y: number; level: number }
  | { t: 'path'; d: string }

type BuddyExtra = Omit<Extract<Glyph, { t: 'buddy' }>, 't' | 'x' | 'y'>

export const ground: Glyph = { t: 'ground' }

export function buddy(x: number, y = 166, extra?: BuddyExtra): Glyph {
  return { t: 'buddy', x, y, ...extra }
}

export function block(x: number, y: number, w: number, h: number): Glyph {
  return { t: 'block', x, y, w, h }
}

export function ball(x: number, y: number, r = 18, opt?: { float?: boolean; fade?: boolean }): Glyph {
  return { t: 'ball', x, y, r, float: opt?.float, fade: opt?.fade }
}

export function bar(x: number, y: number, w: number): Glyph {
  return { t: 'bar', x, y, w }
}

export function arc(d: string, ax?: number, ay?: number, ar?: number, sw = 7): Glyph {
  return { t: 'arc', d, ax, ay, ar, sw }
}

export function arrow(x1: number, y1: number, x2: number, y2: number, sw = 6): Glyph {
  return { t: 'arrow', x1, y1, x2, y2, sw }
}

export function up(x = 246, y = 150, h = 84): Glyph {
  return { t: 'up', x, y, h }
}

export function down(x = 246, y = 62, h = 84): Glyph {
  return { t: 'down', x, y, h }
}

export function contact(x: number, y: number): Glyph {
  return { t: 'contact', x, y }
}

export function point(x: number, y: number): Glyph {
  return { t: 'point', x, y }
}

export function gap(x: number, y: number): Glyph {
  return { t: 'gap', x, y }
}

export function box(x: number, y: number, w: number, h: number): Glyph {
  return { t: 'box', x, y, w, h }
}

export function wall(x = 146, y = 100, w = 32, h = 68): Glyph {
  return { t: 'wall', x, y, w, h }
}

export function house(x = 36, y = 166): Glyph {
  return { t: 'house', x, y }
}

export function tree(x: number, y = 166): Glyph {
  return { t: 'tree', x, y }
}

export function table(x = 78, y = 150, w = 160): Glyph {
  return { t: 'table', x, y, w }
}

export function cup(x: number, y: number, fade = false): Glyph {
  return { t: 'cup', x, y, fade }
}

export function hands(x = 160, y = 128, open = true): Glyph {
  return { t: 'hands', x, y, open }
}

export function star(x: number, y: number): Glyph {
  return { t: 'star', x, y }
}

export function clock(x: number, y: number, hx: number, hy: number): Glyph {
  return { t: 'clock', x, y, hx, hy }
}

export function globe(x = 160, y = 102): Glyph {
  return { t: 'globe', x, y }
}

export function door(x = 70, y = 166): Glyph {
  return { t: 'door', x, y }
}

export function book(x = 78, y = 46): Glyph {
  return { t: 'book', x, y }
}

export function phone(x: number, y: number): Glyph {
  return { t: 'phone', x, y }
}

export function bus(x = 36, y = 162): Glyph {
  return { t: 'bus', x, y }
}

export function bulb(x: number, y: number, on = false): Glyph {
  return { t: 'bulb', x, y, on }
}

export function gear(x: number, y: number): Glyph {
  return { t: 'gear', x, y }
}

export function flame(x: number, y: number): Glyph {
  return { t: 'flame', x, y }
}

export function speed(x: number, y: number): Glyph {
  return { t: 'speed', x, y }
}

export function flag(x: number, y: number): Glyph {
  return { t: 'flag', x, y }
}

export function chair(x: number, y = 150): Glyph {
  return { t: 'chair', x, y }
}

export function bed(x = 48, y = 150): Glyph {
  return { t: 'bed', x, y }
}

export function sun(x: number, y: number): Glyph {
  return { t: 'sun', x, y }
}

export function coin(x: number, y: number): Glyph {
  return { t: 'coin', x, y }
}

export function face(x: number, y: number, mood: 'smile' | 'calm' | 'angry' = 'smile', r = 28): Glyph {
  return { t: 'face', x, y, mood, r }
}

export function mini(x: number, y: number): Glyph {
  return { t: 'mini', x, y }
}

export function bubble(x: number, y: number, w: number, h: number): Glyph {
  return { t: 'bubble', x, y, w, h }
}

export function card(x: number, y: number): Glyph {
  return { t: 'card', x, y }
}

export function check(x: number, y: number): Glyph {
  return { t: 'check', x, y }
}

export function dots(x: number, y: number): Glyph {
  return { t: 'dots', x, y }
}

export function screen(x: number, y: number, on = true): Glyph {
  return { t: 'screen', x, y, on }
}

export function bag(x: number, y: number): Glyph {
  return { t: 'bag', x, y }
}

export function key(x: number, y: number): Glyph {
  return { t: 'key', x, y }
}

export function cloud(x: number, y: number): Glyph {
  return { t: 'cloud', x, y }
}

export function pin(x = 160, y = 156): Glyph {
  return { t: 'pin', x, y }
}

export function ring(x: number, y: number, r = 48): Glyph {
  return { t: 'ring', x, y, r }
}

export function hat(x: number, y: number): Glyph {
  return { t: 'hat', x, y }
}

export function bin(x: number, y: number): Glyph {
  return { t: 'bin', x, y }
}

export function bars(x: number, y: number, level: number): Glyph {
  return { t: 'bars', x, y, level }
}

export function path(d: string): Glyph {
  return { t: 'path', d }
}

export const ARC = 'M42 150 C 96 28, 224 28, 278 150'
