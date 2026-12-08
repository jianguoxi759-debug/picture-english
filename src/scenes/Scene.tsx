import type { ComponentType } from 'react'
import { words } from '../data/words.ts'
import {
  AtBird,
  AtCore,
  AtDoor,
  AtSeven,
  AtStop,
  InCore,
  InKeys,
  InKitchen,
  InMorning,
  InTrouble,
  OffBus,
  OffCore,
  OffLights,
  OffSale,
  OffShoes,
  OnCore,
  OnCup,
  OnNews,
  OnPhone,
  OnPhoto,
  OverCore,
  OverJump,
  OverMeeting,
  OverThink,
  OverWorld,
  ThroughCore,
  ThroughGlass,
  ThroughLetter,
  ThroughPark,
  ThroughWeek,
} from './prepositions.tsx'
import {
  ComeOverCore,
  ComeOverDinner,
  ComeOverFeeling,
  ComeOverHere,
  ComeOverRadio,
  GetUpBed,
  GetUpCore,
  GetUpCourage,
  GetUpStretch,
  GetUpWind,
  GiveUpCore,
  GiveUpKeep,
  GiveUpQuit,
  GiveUpSeat,
  GiveUpSmoking,
  LookUpChart,
  LookUpCore,
  LookUpStars,
  LookUpTeacher,
  LookUpWord,
} from './phrasal.tsx'
import {
  GetAngry,
  GetCoffee,
  GetCore,
  GetHome,
  GetJoke,
  MakeCake,
  MakeCore,
  MakeDecision,
  MakeHappy,
  MakeMoney,
  RunCafe,
  RunCore,
  RunPark,
  RunRiver,
  RunTime,
  TakeBus,
  TakeCore,
  TakeHour,
  TakePhoto,
  TakeUmbrella,
} from './verbs.tsx'

const scenes: Record<string, ComponentType> = {
  'on:core': OnCore,
  'on:cup': OnCup,
  'on:photo': OnPhoto,
  'on:phone': OnPhone,
  'on:news': OnNews,
  'in:core': InCore,
  'in:keys': InKeys,
  'in:kitchen': InKitchen,
  'in:trouble': InTrouble,
  'in:morning': InMorning,
  'at:core': AtCore,
  'at:door': AtDoor,
  'at:seven': AtSeven,
  'at:bird': AtBird,
  'at:stop': AtStop,
  'over:core': OverCore,
  'over:jump': OverJump,
  'over:meeting': OverMeeting,
  'over:think': OverThink,
  'over:world': OverWorld,
  'through:core': ThroughCore,
  'through:park': ThroughPark,
  'through:glass': ThroughGlass,
  'through:letter': ThroughLetter,
  'through:week': ThroughWeek,
  'off:core': OffCore,
  'off:shoes': OffShoes,
  'off:lights': OffLights,
  'off:bus': OffBus,
  'off:sale': OffSale,
  'get-up:core': GetUpCore,
  'get-up:bed': GetUpBed,
  'get-up:stretch': GetUpStretch,
  'get-up:wind': GetUpWind,
  'get-up:courage': GetUpCourage,
  'give-up:core': GiveUpCore,
  'give-up:keep': GiveUpKeep,
  'give-up:smoking': GiveUpSmoking,
  'give-up:seat': GiveUpSeat,
  'give-up:quit': GiveUpQuit,
  'look-up:core': LookUpCore,
  'look-up:stars': LookUpStars,
  'look-up:word': LookUpWord,
  'look-up:chart': LookUpChart,
  'look-up:teacher': LookUpTeacher,
  'come-over:core': ComeOverCore,
  'come-over:dinner': ComeOverDinner,
  'come-over:here': ComeOverHere,
  'come-over:feeling': ComeOverFeeling,
  'come-over:radio': ComeOverRadio,
  'get:core': GetCore,
  'get:coffee': GetCoffee,
  'get:home': GetHome,
  'get:angry': GetAngry,
  'get:joke': GetJoke,
  'take:core': TakeCore,
  'take:umbrella': TakeUmbrella,
  'take:photo': TakePhoto,
  'take:bus': TakeBus,
  'take:hour': TakeHour,
  'make:core': MakeCore,
  'make:cake': MakeCake,
  'make:decision': MakeDecision,
  'make:money': MakeMoney,
  'make:happy': MakeHappy,
  'run:core': RunCore,
  'run:park': RunPark,
  'run:cafe': RunCafe,
  'run:river': RunRiver,
  'run:time': RunTime,
}

function assertCoverage() {
  const missing: string[] = []
  for (const word of words) {
    if (word.examples.length < 3 || word.examples.length > 4) {
      missing.push(`${word.id} 的例句数量是 ${word.examples.length}`)
    }
    if (!scenes[`${word.id}:core`]) missing.push(`${word.id}:core`)
    for (const example of word.examples) {
      const key = `${word.id}:${example.id}`
      if (!scenes[key]) missing.push(key)
    }
  }
  if (missing.length > 0) {
    throw new Error(`画面还没画完：${missing.join('、')}`)
  }
}

assertCoverage()

export function Scene({ wordId, variant }: { wordId: string; variant: string }) {
  const Picture = scenes[`${wordId}:${variant}`]
  if (!Picture) return null
  return <Picture />
}
