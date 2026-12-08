export type CategoryId = 'prepositions' | 'phrasal' | 'verbs'

export type Example = {
  id: string
  en: string
  zh: string
}

export type Word = {
  id: string
  en: string
  category: CategoryId
  cardZh: string
  pictureZh: string
  examples: Example[]
}

export type Category = {
  id: CategoryId
  zh: string
  en: string
  blurb: string
  previewWordId: string
}

export const categories: Category[] = [
  {
    id: 'prepositions',
    zh: '介词',
    en: 'Prepositions',
    blurb: '位置其实是一幅画',
    previewWordId: 'over',
  },
  {
    id: 'phrasal',
    zh: '短语动词',
    en: 'Phrasal verbs',
    blurb: '小词把方向画出来',
    previewWordId: 'give-up',
  },
  {
    id: 'verbs',
    zh: '多义动词',
    en: 'Core verbs',
    blurb: '一个动作，很多画面',
    previewWordId: 'get',
  },
]

export const words: Word[] = [
  {
    id: 'on',
    en: 'on',
    category: 'prepositions',
    cardZh: '贴在一个面上',
    pictureZh: '一样东西贴在一个面上，两个表面碰在一起。',
    examples: [
      {
        id: 'cup',
        en: 'The cup is on the table.',
        zh: '杯子贴在桌面这个平面上，杯底和桌面碰在一起。',
      },
      {
        id: 'photo',
        en: 'The photo is on the wall.',
        zh: '墙也是一个面，只是竖着。照片贴在这个面上。',
      },
      {
        id: 'phone',
        en: 'She is on the phone.',
        zh: '她的注意力贴在这通电话上，暂时不离开这条线。',
      },
      {
        id: 'news',
        en: 'The news is on.',
        zh: '新闻贴在屏幕这个面上，正在那儿播放。',
      },
    ],
  },
  {
    id: 'in',
    en: 'in',
    category: 'prepositions',
    cardZh: '在范围里面',
    pictureZh: '一样东西待在一个有边界的范围里面。',
    examples: [
      {
        id: 'keys',
        en: 'The keys are in the bag.',
        zh: '钥匙在包这个容器的边界里面。',
      },
      {
        id: 'kitchen',
        en: 'He is in the kitchen.',
        zh: '人在厨房这间屋子的墙里面，不是站在门口那个点上。',
      },
      {
        id: 'trouble',
        en: 'She is in trouble.',
        zh: '麻烦像一个盒子。她在这个盒子里面。',
      },
      {
        id: 'morning',
        en: 'I read in the morning.',
        zh: '早上是一段时间的范围。阅读发生在这段范围里面。',
      },
    ],
  },
  {
    id: 'at',
    en: 'at',
    category: 'prepositions',
    cardZh: '一个精确的点',
    pictureZh: '一个精确的点。不是一片地方，也不是一个容器。',
    examples: [
      {
        id: 'door',
        en: 'She is at the door.',
        zh: '人站在门口那个点上，还没有进到门里面。',
      },
      {
        id: 'seven',
        en: 'We meet at seven.',
        zh: '七点是时间线上的一个点，大家在这个点会合。',
      },
      {
        id: 'bird',
        en: 'Look at the bird.',
        zh: '目光落在小鸟那个点上。',
      },
      {
        id: 'stop',
        en: 'Wait at the bus stop.',
        zh: '人停在车站那个点上，等车来。',
      },
    ],
  },
  {
    id: 'over',
    en: 'over',
    category: 'prepositions',
    cardZh: '从上方经过',
    pictureZh: '一条弧线，从某样东西的上方经过，走到另一边。',
    examples: [
      {
        id: 'jump',
        en: 'She jumped over the wall.',
        zh: '她沿着这条弧线，从墙的上方跳到另一边。',
      },
      {
        id: 'meeting',
        en: 'The meeting is over.',
        zh: '弧线已经走到头了。会议从开始，走到了结束的那一边。',
      },
      {
        id: 'think',
        en: 'Think it over.',
        zh: '想法在脑子里走一条弧线，翻到另一面再看一遍。',
      },
      {
        id: 'world',
        en: 'They have friends all over the world.',
        zh: '同一条弧线铺在整个地球上。朋友不是一个点，而是盖满了这幅画。',
      },
    ],
  },
  {
    id: 'through',
    en: 'through',
    category: 'prepositions',
    cardZh: '从中间穿过',
    pictureZh: '从一边进入，穿过内部，从另一边出来。',
    examples: [
      {
        id: 'park',
        en: 'We walked through the park.',
        zh: '我们从公园这一头进去，穿过里面，走到那一头。',
      },
      {
        id: 'glass',
        en: 'I can see through the glass.',
        zh: '视线从玻璃的这边穿进去，从那边出来。',
      },
      {
        id: 'letter',
        en: 'Read through the letter.',
        zh: '目光从信的开头穿到结尾，中间不跳开。',
      },
      {
        id: 'week',
        en: 'The shop is open Monday through Friday.',
        zh: '时间从周一穿到周五，中间这几天一直连着。',
      },
    ],
  },
  {
    id: 'off',
    en: 'off',
    category: 'prepositions',
    cardZh: '离开表面',
    pictureZh: '本来贴在一个面上，现在离开了，不再接触。',
    examples: [
      {
        id: 'shoes',
        en: 'Take off your shoes.',
        zh: '鞋子离开脚这个面，中间出现一道缝。',
      },
      {
        id: 'lights',
        en: 'The lights are off.',
        zh: '灯光离开了灯泡。亮着的状态掉下去了。',
      },
      {
        id: 'bus',
        en: 'We got off the bus.',
        zh: '人从公交车这个面上走下来，不再待在车上。',
      },
      {
        id: 'sale',
        en: 'This shirt is ten percent off.',
        zh: '价格从原来的数字上掉下来一截。',
      },
    ],
  },
  {
    id: 'get-up',
    en: 'get up',
    category: 'phrasal',
    cardZh: '从低处站起来',
    pictureZh: '身体或一股劲，从低的地方向上立起来。',
    examples: [
      {
        id: 'bed',
        en: 'I get up at seven.',
        zh: '人从床上向上立起来。七点是这一下起来的时间。',
      },
      {
        id: 'stretch',
        en: 'Get up and stretch.',
        zh: '从椅子的低处向上站直，把身体展开。',
      },
      {
        id: 'wind',
        en: 'The wind got up at night.',
        zh: '风从平静里向上起来，变得更强。',
      },
      {
        id: 'courage',
        en: 'She got up the courage to speak.',
        zh: '勇气从心里向上升起来，她这才能开口。',
      },
    ],
  },
  {
    id: 'give-up',
    en: 'give up',
    category: 'phrasal',
    cardZh: '松开手',
    pictureZh: '双手松开，把抓住的东西放走。',
    examples: [
      {
        id: 'keep',
        en: "Don't give up.",
        zh: '画面是双手正在松开。这句话是在说：先别松手。',
      },
      {
        id: 'smoking',
        en: 'He gave up smoking.',
        zh: '烟从手里放开，人不再把它抓住。',
      },
      {
        id: 'seat',
        en: 'Please give up your seat.',
        zh: '把座位让出去。人离开那个位子，手松开了。',
      },
      {
        id: 'quit',
        en: 'Okay, I give up.',
        zh: '我松开手。这题我不再抓着不放。',
      },
    ],
  },
  {
    id: 'look-up',
    en: 'look up',
    category: 'phrasal',
    cardZh: '抬头去找',
    pictureZh: '头抬起来，目光向更高的地方找。',
    examples: [
      {
        id: 'stars',
        en: 'Look up at the stars.',
        zh: '头抬起来，目光落到上面的星星上。',
      },
      {
        id: 'word',
        en: 'Look up the word in a dictionary.',
        zh: '目光在词典里向上搜寻，找到那一行词。',
      },
      {
        id: 'chart',
        en: 'Things are looking up.',
        zh: '情况像一条线，正在抬头向上。',
      },
      {
        id: 'teacher',
        en: 'The kids look up to their teacher.',
        zh: '孩子抬头看向更高处的老师，带着尊敬。',
      },
    ],
  },
  {
    id: 'come-over',
    en: 'come over',
    category: 'phrasal',
    cardZh: '从那边过来',
    pictureZh: '从远处沿一条弧线，来到你这边。',
    examples: [
      {
        id: 'dinner',
        en: 'Come over for dinner.',
        zh: '人从自己那边沿弧线来到你家，坐到饭桌旁。',
      },
      {
        id: 'here',
        en: 'Come over here.',
        zh: '从那边走到你身边这个位置。',
      },
      {
        id: 'feeling',
        en: 'A calm feeling came over her.',
        zh: '平静像一阵波，从远处罩到她身上。',
      },
      {
        id: 'radio',
        en: 'The news came over the radio.',
        zh: '消息沿电波过来，到达这台收音机。',
      },
    ],
  },
  {
    id: 'get',
    en: 'get',
    category: 'verbs',
    cardZh: '移到你这边',
    pictureZh: '一样东西，或一种状态，移到你这边。你到达了它。',
    examples: [
      {
        id: 'coffee',
        en: 'Can I get a coffee?',
        zh: '咖啡从柜台移到你手里。',
      },
      {
        id: 'home',
        en: 'I got home late.',
        zh: '人沿路移动，到达家这个位置。',
      },
      {
        id: 'angry',
        en: 'He got angry.',
        zh: '生气这种状态移到他身上。他到达了“生气”。',
      },
      {
        id: 'joke',
        en: 'Did you get the joke?',
        zh: '笑话的意思移进脑子里。你到达了“懂了”。',
      },
    ],
  },
  {
    id: 'take',
    en: 'take',
    category: 'verbs',
    cardZh: '抓过来',
    pictureZh: '手伸出去，把东西抓过来，带到自己这边。',
    examples: [
      {
        id: 'umbrella',
        en: 'Take an umbrella.',
        zh: '手把伞抓过来，带在身边。',
      },
      {
        id: 'photo',
        en: 'She took a photo of the lake.',
        zh: '相机把湖面抓进一张小照片里。',
      },
      {
        id: 'bus',
        en: "Let's take the bus.",
        zh: '人被带上公交车，车再把你带走。',
      },
      {
        id: 'hour',
        en: 'It takes an hour.',
        zh: '这件事从你这里拿走一个小时。',
      },
    ],
  },
  {
    id: 'make',
    en: 'make',
    category: 'verbs',
    cardZh: '做成新的东西',
    pictureZh: '把分开的材料，做成一个新的东西。',
    examples: [
      {
        id: 'cake',
        en: 'She made a cake.',
        zh: '几样材料被做成一块蛋糕。',
      },
      {
        id: 'decision',
        en: 'I need to make a decision.',
        zh: '几个分散的选项，被收成一个决定。',
      },
      {
        id: 'money',
        en: 'He makes good money.',
        zh: '他的工作被做成钱，到了他手里。',
      },
      {
        id: 'happy',
        en: 'The song made her happy.',
        zh: '这首歌把她做成了开心的状态。',
      },
    ],
  },
  {
    id: 'run',
    en: 'run',
    category: 'verbs',
    cardZh: '不停地跑、流、转',
    pictureZh: '不停地快速移动。可以是腿在跑，水在流，也可以是事情在运转。',
    examples: [
      {
        id: 'park',
        en: 'I run in the park every morning.',
        zh: '人在公园里快速向前移动，停不下来的那种。',
      },
      {
        id: 'cafe',
        en: 'She runs a small cafe.',
        zh: '她让这家小店像齿轮一样转起来。',
      },
      {
        id: 'river',
        en: 'The river runs through the town.',
        zh: '河水穿过小镇，不停地流。',
      },
      {
        id: 'time',
        en: 'We are running out of time.',
        zh: '时间像沙子一样往下跑，快要流完了。',
      },
    ],
  },
]

export function isCategoryId(id: string): id is CategoryId {
  return categories.some((category) => category.id === id)
}

export function getCategory(id: string): Category | undefined {
  return categories.find((category) => category.id === id)
}

export function wordsIn(category: CategoryId): Word[] {
  return words.filter((word) => word.category === category)
}

export function getWord(id: string): Word | undefined {
  return words.find((word) => word.id === id)
}
