import type { Glyph } from '../scenes/glyphs.ts'
import {
  arrow,
  ball,
  bar,
  bed,
  book,
  box,
  buddy,
  bus,
  card,
  check,
  clock,
  cloud,
  coin,
  cup,
  door,
  flag,
  gear,
  globe,
  ground,
  house,
  key,
  path,
  phone,
  pin,
  star,
  sun,
  table,
  tree,
  wall,
} from '../scenes/glyphs.ts'

export type Motif =
  | 'visit'
  | 'party'
  | 'talk'
  | 'time'
  | 'people'
  | 'money'
  | 'weather'
  | 'home'
  | 'food'
  | 'travel'
  | 'book'
  | 'feeling'
  | 'work'
  | 'place'
  | 'rule'
  | 'body'
  | 'sound'
  | 'move'

export function notebookScene(motif: Motif, salt: number, variant: number): Glyph[] {
  const shift = (salt + variant * 17) % 36
  const left = 70 + (shift % 20)
  const right = 210 + (shift % 16)
  switch (motif) {
    case 'visit':
      return variant === 0
        ? [ground, house(36, 166), buddy(left + 40, 166), door(right, 166)]
        : variant === 1
          ? [ground, door(50, 166), buddy(140, 166), buddy(210, 166)]
          : variant === 2
            ? [ground, house(180, 166), buddy(80, 166, { pose: 'run' }), arrow(110, 120, 170, 120)]
            : [ground, house(40, 166), sun(240, 48), buddy(150, 166)]
    case 'party':
      return variant === 0
        ? [ground, star(160, 46), buddy(left, 166, { mood: 'smile' }), buddy(right, 166, { mood: 'smile' })]
        : variant === 1
          ? [ground, flag(80, 70), buddy(180, 166, { mood: 'smile' })]
          : variant === 2
            ? [table(60, 150, 180), cup(120, 108), cup(180, 112), star(240, 48)]
            : [ground, sun(70, 48), buddy(160, 166), star(230, 56)]
    case 'talk':
      return variant === 0
        ? [ground, buddy(left, 166), buddy(right, 166, { flip: true }), card(140, 48)]
        : variant === 1
          ? [phone(70, 64), buddy(200, 166), arrow(120, 110, 180, 120)]
          : variant === 2
            ? [ground, buddy(90, 166, { mood: 'think' }), card(170, 50), check(240, 120)]
            : [card(50, 44), card(170, 70), buddy(250, 166)]
    case 'time':
      return variant === 0
        ? [clock(160, 96, 160, 58), bar(60, 160, 80 + (salt % 40))]
        : variant === 1
          ? [clock(90, 80, 70, 100), sun(220, 56), ground]
          : variant === 2
            ? [card(50, 40), clock(220, 78, 220, 50), ground]
            : [ground, clock(200, 70, 200, 46), buddy(90, 166)]
    case 'people':
      return variant === 0
        ? [ground, buddy(left, 166), buddy(right, 166)]
        : variant === 1
          ? [ground, buddy(80, 166), buddy(150, 166), buddy(220, 166)]
          : variant === 2
            ? [ground, buddy(120, 166, { mood: 'smile' }), star(200, 50)]
            : [ground, buddy(160, 166), pin(160, 70)]
    case 'money':
      return variant === 0
        ? [ground, coin(120, 90), coin(180, 110), buddy(250, 166)]
        : variant === 1
          ? [card(60, 46), coin(200, 100), ground]
          : variant === 2
            ? [ground, house(40, 166), coin(160, 80), buddy(230, 166)]
            : [coin(80, 70), coin(140, 100), coin(200, 70)]
    case 'weather':
      return variant === 0
        ? [ground, sun(80, 50), cloud(200, 62), buddy(150, 166, { gaze: 'up' })]
        : variant === 1
          ? [ground, cloud(160, 56), buddy(160, 166)]
          : variant === 2
            ? [ground, sun(160, 48), tree(70, 166), tree(240, 166)]
            : [cloud(90, 50), cloud(200, 70), ground]
    case 'home':
      return variant === 0
        ? [ground, house(50, 166), buddy(180, 166), door(250, 166)]
        : variant === 1
          ? [ground, house(160, 166), sun(60, 46)]
          : variant === 2
            ? [bed(40, 150), buddy(160, 150, { pose: 'lie' }), ground]
            : [ground, house(36, 166), house(150, 166), tree(250, 166)]
    case 'food':
      return variant === 0
        ? [table(60, 150, 190), cup(120, 104), cup(190, 112)]
        : variant === 1
          ? [ground, buddy(90, 166), cup(180, 96), table(150, 150, 120)]
          : variant === 2
            ? [table(40, 150, 120), table(170, 150, 110), cup(90, 108)]
            : [ground, cup(100, 90), cup(170, 100), cup(230, 90)]
    case 'travel':
      return variant === 0
        ? [ground, globe(100, 100), buddy(220, 166), arrow(140, 120, 190, 130)]
        : variant === 1
          ? [ground, bus(30, 162), buddy(220, 166)]
          : variant === 2
            ? [globe(160, 100), pin(160, 116), flag(240, 60)]
            : [ground, path('M40 160 H280'), buddy(80, 166, { pose: 'run' })]
    case 'book':
      return variant === 0
        ? [book(50, 42), buddy(200, 166), card(150, 70)]
        : variant === 1
          ? [book(80, 40), book(180, 70)]
          : variant === 2
            ? [ground, buddy(100, 166, { gaze: 'down' }), book(170, 50)]
            : [card(40, 40), book(160, 50), check(250, 130)]
    case 'feeling':
      return variant === 0
        ? [ground, buddy(160, 166, { mood: salt % 2 ? 'calm' : 'think' }), star(160, 44)]
        : variant === 1
          ? [ground, buddy(100, 166, { mood: 'smile' }), buddy(210, 166)]
          : variant === 2
            ? [ground, buddy(160, 166, { gaze: 'down' }), cloud(160, 48)]
            : [ground, buddy(90, 166), sun(220, 52)]
    case 'work':
      return variant === 0
        ? [ground, house(36, 166), gear(150, 88), buddy(240, 166)]
        : variant === 1
          ? [ground, buddy(90, 166), gear(190, 80), box(220, 120, 50, 30)]
          : variant === 2
            ? [table(50, 150, 160), card(80, 50), buddy(230, 166)]
            : [ground, gear(100, 80), gear(190, 110)]
    case 'place':
      return variant === 0
        ? [ground, house(40, 166), tree(160, 166), tree(240, 166)]
        : variant === 1
          ? [globe(150, 100), pin(200, 120)]
          : variant === 2
            ? [ground, wall(40, 50, 30, 110), house(160, 166)]
            : [ground, tree(80, 166), house(170, 166), sun(250, 46)]
    case 'rule':
      return variant === 0
        ? [card(60, 42), check(190, 110), buddy(250, 166)]
        : variant === 1
          ? [ground, wall(150, 60, 28, 100), buddy(80, 166)]
          : variant === 2
            ? [card(50, 48), arrow(160, 100, 220, 100), check(250, 100)]
            : [ground, pin(160, 150), card(70, 40)]
    case 'body':
      return variant === 0
        ? [ground, buddy(160, 166, { mood: 'calm' }), bed(40, 150)]
        : variant === 1
          ? [ground, buddy(120, 166), ball(200, 80, 16)]
          : variant === 2
            ? [bed(36, 148), buddy(170, 150, { pose: 'lie' })]
            : [ground, buddy(100, 166, { pose: 'run' }), buddy(200, 166)]
    case 'sound':
      return variant === 0
        ? [ground, buddy(100, 166), phone(190, 70), card(230, 120)]
        : variant === 1
          ? [ground, buddy(160, 166, { gaze: 'up' }), star(160, 46)]
          : variant === 2
            ? [book(40, 44), buddy(200, 166), phone(120, 80)]
            : [ground, buddy(80, 166), buddy(200, 166, { flip: true })]
    case 'move':
      return variant === 0
        ? [ground, buddy(80, 166, { pose: 'run' }), arrow(120, 120, 220, 120), house(240, 166)]
        : variant === 1
          ? [ground, path('M36 156 H284'), buddy(140, 166, { pose: 'run' })]
          : variant === 2
            ? [box(40, 100, 60, 40), arrow(120, 120, 190, 120), buddy(240, 166)]
            : [ground, key(70, 90), arrow(120, 110, 190, 110), door(230, 166)]
  }
}
