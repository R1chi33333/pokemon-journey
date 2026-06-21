// Game constants and data for Pokemon Journey

export const LOCATIONS = [
  {
    id: 'viridian_forest',
    name: 'トキワの森',
    nameZH: '常磐森林',
    emoji: '🌲',
    description: '皮卡丘最爱的地方，虫虫宝可梦们的乐园',
    durationMinutes: 3,
    durationLabel: '3分钟',
    postcard: 'forest',
    color: '#389820',
    rewards: {
      berries: { oran: [1, 2], pecha: [0, 1] },
      coins: [5, 15],
      postcardChance: 0.9,
    },
  },
  {
    id: 'cerulean_cape',
    name: 'ハナダのみさき',
    nameZH: '华蓝海岬',
    emoji: '🌊',
    description: '碧蓝的大海，浪花中有神秘的宝可梦！',
    durationMinutes: 10,
    durationLabel: '10分钟',
    postcard: 'ocean',
    color: '#2870e8',
    rewards: {
      berries: { sitrus: [1, 2], pecha: [0, 1] },
      coins: [10, 25],
      postcardChance: 0.95,
    },
  },
  {
    id: 'mt_moon',
    name: 'ふじさん',
    nameZH: '月亮山',
    emoji: '🌙',
    description: '充满神秘月之石的深邃洞窟',
    durationMinutes: 20,
    durationLabel: '20分钟',
    postcard: 'cave',
    color: '#4848a0',
    rewards: {
      berries: { oran: [2, 3], sitrus: [1, 2] },
      coins: [20, 40],
      postcardChance: 1.0,
    },
  },
];

export const ITEMS = {
  oran: {
    id: 'oran',
    name: '木子果',
    nameJP: 'オレンのみ',
    emoji: '🫐',
    description: '恢复体力的蓝色浆果',
    color: '#2870e8',
    bgColor: '#a8c8f8',
  },
  pecha: {
    id: 'pecha',
    name: '桃子果',
    nameJP: 'モモンのみ',
    emoji: '🍑',
    description: '粉红甜蜜的浆果，皮卡丘最爱！',
    color: '#e04090',
    bgColor: '#f8b8d8',
  },
  sitrus: {
    id: 'sitrus',
    name: '香橙果',
    nameJP: 'オボンのみ',
    emoji: '🍊',
    description: '散发清香的黄绿色浆果',
    color: '#38b820',
    bgColor: '#a8e098',
  },
};

export const PIKACHU_MOODS = {
  happy: { emoji: '😊', text: '皮卡丘很开心！', color: '#f8d030' },
  excited: { emoji: '⚡', text: '皮卡丘超兴奋！', color: '#f8c800' },
  sleepy: { emoji: '😴', text: '皮卡丘有点困...', color: '#a0b8d0' },
  curious: { emoji: '🤔', text: '皮卡丘在想什么呢...', color: '#c0d0e8' },
  ready: { emoji: '🎒', text: '皮卡丘准备出发了！', color: '#58c838' },
};

export const INITIAL_GAME_STATE = {
  pikachu: {
    isHome: true,
    mood: 'happy',
    happiness: 80,
    level: 1,
    totalJourneys: 0,
  },
  journey: null,
  inventory: {
    oran: 5,
    pecha: 3,
    sitrus: 2,
  },
  packed: {
    oran: 0,
    pecha: 0,
    sitrus: 0,
  },
  postcards: [],
  coins: 20,
  lastSeen: null,
};

export const POSTCARD_MESSAGES = {
  forest: [
    '这里的虫虫宝可梦好可爱！我遇到了独角虫！',
    '森林里好凉快，我在树荫下睡了一觉~',
    '捡到了一颗发光的石头，给你带回来了！',
    '在这里遇到了比雕！它盘旋在高空好帅！',
  ],
  ocean: [
    '海浪好好听，我在沙滩上睡着了...',
    '看到了鲤鱼王在跳水！好壮观！',
    '海风凉凉的，我的毛发都蓬起来了！',
    '捡到了一个漂亮的贝壳，送给你！',
  ],
  cave: [
    '洞穴里好深好黑，但是月之石在发光！',
    '遇到了化石，好古老的气息！',
    '在这里见到了超梦的壁画！好神秘！',
    '小拨拨一直跟着我，我给它唱了首歌。',
  ],
};
