// GBA-style pixel art sprite data
// Each string row must be the same length
// Color codes are defined per-sprite in PALETTES

export const PALETTES = {
  pikachu: {
    '.': null,
    'B': '#1c1c1c',
    'b': '#383838',  // right-side shadow outline
    'Y': '#f8c800',
    'y': '#fce858',
    'D': '#c89800',
    'd': '#906000',
    'W': '#f8f8f8',
    'R': '#e03048',
    'r': '#b82030',
    'N': '#282010',
  },
  room: {
    '.': null,
    'W': '#b8cce0',  // wall light blue
    'w': '#8aacc8',  // wall shadow
    'F': '#d4b070',  // floor tan
    'f': '#b89050',  // floor dark grain
    'T': '#784020',  // table dark wood
    't': '#a05028',  // table top wood
    'S': '#f8f8e0',  // sky
    'C': '#f8f8f8',  // cloud
    'G': '#58c838',  // grass/tree outside
    'g': '#389820',  // tree dark
    'Z': '#78c8f8',  // sky blue
    'X': '#604018',  // window frame
  },
  items: {
    '.': null,
    'B': '#1c1c1c',
    'R': '#f82828',  // red (pokeball top)
    'W': '#f8f8f8',  // white
    'b': '#c01818',  // pokeball dark red
    'O': '#f88018',  // oran berry orange
    'o': '#c85810',  // oran berry dark
    'P': '#f040a0',  // pecha berry pink
    'p': '#b82878',  // pecha dark
    'G': '#40c838',  // sitrus green
    'g': '#289820',  // sitrus dark
    'Y': '#f8d800',  // coin gold
    'y': '#c8a000',  // coin dark
    'L': '#5888f8',  // letter blue
    'l': '#3058c8',  // letter dark
  },
  pikachu_walk: {
    '.': null,
    'B': '#1c1c1c',
    'b': '#383838',
    'Y': '#f8c800',
    'y': '#fce858',
    'W': '#f8f8f8',
    'R': '#e03048',
    'D': '#c89800',
    'd': '#906000',
  },
  postcard_forest: {
    '.': null,
    'S': '#78c8f8',  // sky
    'G': '#58c838',  // light grass
    'g': '#389820',  // dark grass/tree
    'T': '#604018',  // tree trunk
    'F': '#90d050',  // leaf light
    'f': '#58a028',  // leaf dark
    'W': '#f8f8f8',  // cloud
    'P': '#f8e080',  // path/dirt
    'p': '#d0a850',  // path dark
  },
  postcard_ocean: {
    '.': null,
    'S': '#48a8f8',  // sky
    'W': '#f8f8f8',  // cloud
    'O': '#2870e8',  // ocean deep
    'o': '#5898f8',  // ocean light
    'B': '#f0e898',  // beach sand
    'b': '#c8c060',  // sand dark
    'R': '#c84040',  // lighthouse red
    'r': '#f8f8f8',  // lighthouse white
  },
  postcard_cave: {
    '.': null,
    'K': '#181820',  // cave dark
    'k': '#303048',  // cave medium
    'S': '#4848a0',  // cave blue glow
    'R': '#f8a020',  // torch orange
    'r': '#f84020',  // torch red
    'W': '#a0a0c0',  // rock light
    'w': '#606080',  // rock dark
    'G': '#80f8a0',  // crystal green glow
  },
};

// 16x20 Pikachu sprite (front, sitting)
export const PIKACHU_FRONT = [
  '....BB....BB....',  //  0 ear tips
  '...BYYB..BYYB...',  //  1 ears
  '...BYYB..BYYB...',  //  2 ears
  '....BB....BB....',  //  3 ear base
  '..BYYYYYYYYYYb..',  //  4 head top
  '.BYYYYYYYYYYYYb.',  //  5 head wide
  '.BYBByYYYYBByYb.',   //  6 eyes (16 chars)
  '.BYBWyYYYYBWyYb.',   //  7 eye whites
  '.BYBByYYYYBByYb.',   //  8 eyes
  '.BYYYYYYYYYYYYb.',  //  9
  '.BYRRYYYYYYYYRR.',  // 10 cheeks (simplified for width)
  '.BYRRYYYYYYYRRb.',  // 11 cheeks
  '.BYYYYNYYNYYYYb.',  // 12 nose dots
  '.BYYYYYYYYYYYYb.',  // 13
  '..BYYYYYYYYYYb..',  // 14 body
  '..BYYYYYYYYYYb..',  // 15 body
  '..BYYYYYYYYYYb..',  // 16 body
  '..BYYBd..dBYYb..',  // 17 legs
  '...BBB....BBB...',  // 18 feet
  '................',  // 19 empty
];

// 12x16 Pikachu walking (side view, frame 1)
export const PIKACHU_WALK_1 = [
  '...BYYYYB...',  //  0 head
  '..BYYYYYYB..',  //  1
  '.BYBByYYYYb.',  //  2 eye
  '.BYBWyYYYYb.',  //  3 eye
  '.BYBByYYYYb.',  //  4
  '.BYRRYYYYYb.',  //  5 cheek
  '.BYYYYYYYYb.',  //  6
  '.BYYYYYYYYb.',  //  7 body
  '.BYYYYYYYYb.',  //  8
  '.BYYBd..Bdb.',  //  9
  '..BBd....dB.',  // 10 legs
  '...Bd....dB.',  // 11 feet
  '....BB..BB..',  // 12 feet bottom
  '............',  // 13
  '............',  // 14
  '............',  // 15
];

// 12x16 Pikachu walking (side view, frame 2)
export const PIKACHU_WALK_2 = [
  '...BYYYYB...',  //  0 head
  '..BYYYYYYB..',  //  1
  '.BYBByYYYYb.',  //  2 eye
  '.BYBWyYYYYb.',  //  3 eye
  '.BYBByYYYYb.',  //  4
  '.BYRRYYYYYb.',  //  5 cheek
  '.BYYYYYYYYb.',  //  6
  '.BYYYYYYYYb.',  //  7 body
  '.BYYYYYYYYb.',  //  8
  '..BYYBd.Bdb.',  //  9 different leg position
  '...BBBd.dBB.',  // 10
  '....Bdd.dB..',  // 11
  '.....BB.BB..',  // 12
  '............',  // 13
  '............',  // 14
  '............',  // 15
];

// 8x8 Pokéball item sprite
export const POKEBALL = [
  '..BRRB..',
  '.BRRRRb.',
  'BRRRRRRb',
  'BWWWWWWb',
  'BWWBbWWb',
  'BWWWWWWb',
  '.bbbbbbb.',  // intentional wrapping is fine, SVG clips
  '..bbbb..',
];

// 6x6 Oran Berry sprite
export const ORAN_BERRY = [
  '..BB..',
  '.BOOb.',
  'BOOOOb',
  'BOOOOb',
  '.bOOb.',
  '..bb..',
];

// 6x6 Pecha Berry
export const PECHA_BERRY = [
  '..BB..',
  '.BPPb.',
  'BPPPPb',
  'BPPPPb',
  '.bPPb.',
  '..bb..',
];

// 6x6 Sitrus Berry
export const SITRUS_BERRY = [
  '..BB..',
  '.BGGb.',
  'BGGGGb',
  'BGGGGb',
  '.bGGb.',
  '..bb..',
];

// 8x6 Coin sprite
export const COIN = [
  '.BYYY.',
  'BYyYYb',
  'BYYYYb',
  'BYyYYb',
  '.bYYb.',
  '..bb..',
];

// 10x8 Letter/postcard sprite
export const LETTER = [
  'BBBBBBBBBB',
  'BLLLLLLLLB',
  'BLlLLLLlLB',
  'BLLlLLlLLB',
  'BLLLlLLLLB',
  'BLLLLLLLLb',
  'BLLLLLLLLb',
  'bbbbbbbbbb',
];

// Room background tiles (each tile is 16x8)
export const WALL_TILE = [
  'WWWWWWWWWWWWWWWw',
  'WWWWWWWwWWWWWWWW',
  'WWWWWWwwwWWWWWWW',
  'WWWWWWWwWWWWWWWW',
  'WWWWwWWWWWwWWWWW',
  'WWWwwwWWWwwwWWWW',
  'WWWWwWWWWWwWWWWW',
  'WWWWWWWWWWWWWWWw',
];

export const FLOOR_TILE = [
  'FFFFFFFFFFFFFFFF',
  'FFFFFFFFFFFFFFFf',
  'FFFFFFFFFFFFFFFf',
  'FFFFFFFFFFFFFFFf',
  'ffffffffffffffff',
  'FFFFFFFFFFFFFFFf',
  'FFFFFFFFFFFFFFFf',
  'FFFFFFFFFFFFFFFf',
];

// 24x20 Window scene (outdoor view)
export const WINDOW_SCENE = [
  'ZZZZZZZZZZZZZZZZZZZZZZXX',
  'ZZZWWWZZZZZZZZZZZZZZZZXX',
  'ZZWWWWWZZZZZZZZZZZZZZZXX',
  'ZZZWWWZZZZZZZZWWWWWZZZXX',
  'ZZZZZZZZZZZZWWWWWWWWZZXX',
  'ZZZZZZZZZZZZzWWWWWWZZXX',
  'ZZZZZZZZZZZZZZZZZZZZgXX',
  'ZZZZZZZZZZZZZZZZZZZGgXX',
  'ZZZZGGGZZZZZZZZZZGGGgXX',
  'ZZZFGGGGZZZZZZZFGGGGgXX',
  'ZZZFGGGGZZZZZZZFGGGGgXX',
  'ZZZTGGGGZZZZZZZTGGGGgXX',
  'ZZZTGGGGZZZZZZZTGGGGgXX',
  'GGGTGGGGGGGGGGGTGGGGgXX',
  'gggTggggggggggTgggggXX',
  'gggTTTTTTTTTTTTTggggXX',
  'ggggggggggggggggggggXX',
  'GGGGGGGGGGGGGGGGGGGGXX',
  'ggggggggggggggggggggXX',
  'XXXXXXXXXXXXXXXXXXXXXXXXX',
];

// 24x14 Table sprite (top-down view)
export const TABLE_TOP = [
  'BBBBBBBBBBBBBBBBBBBBBBB.',
  'BtttttttttttttttttttttB',
  'BtttttttttttttttttttttB',
  'BTttttttttttttttttttttB',
  'BTttttttttttttttttttttB',
  'BTttttttttttttttttttttB',
  'BTttttttttttttttttttttB',
  'BTttttttttttttttttttttB',
  'BTttttttttttttttttttttB',
  'BTttttttttttttttttttttB',
  'BTttttttttttttttttttttB',
  'BBBBBBBBBBBBBBBBBBBBBBB',
  'BT...................TB',
  'BT...................TB',
];

// Postcard scene: Viridian Forest
export const POSTCARD_FOREST = [
  'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS',
  'SSSSWWWWWWSSSSSSSSSSSSSSSSSSSSSSSSSSSS',
  'SSSWWWWWWWWSSSSSSSSSSSSSSSSSSSSSSSSSS',
  'SSSSWWWWWWSSSSSSSSSSWWWWWSSSSSSSSSSSS',
  'SSSSSSSSSSSSSSSSSSSWWWWWWWSSSSSSSSSSSS',
  'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS',
  'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS',
  'FFFFFFFFFFFFfFFFFFFFFFFFFFFFfFFFFFFFF',
  'fFFFFFFFFFFffFFFFFFFFFFFFFFffFFFFFFFFF',
  'FFFFFFFFFFFFFFFFFFFFFFFFFFFFFfFFFFFFF',
  'GggggggGGGggggggGGGggggGGGggggggggGG',
  'gGGGGGGGgGGGGGGGgGGGGGGgGGGGGGGgGGG',
  'GGfFFGGGGGGfFFGGGGGfFFGGGGGfFFGGGGGG',
  'GGFffFGGGGGFffFGGGGGFffFGGGGFffFGGGG',
  'TTGFffFTTTTGFffFTTTTGFffFTTTGFffFTTT',
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  'PPPPppppPPPPppppPPPPppppPPPPppppPPP',
  'pPPPPppppPPPPppppPPPPppppPPPPppppPPP',
  'pppppppppppppppppppppppppppppppppppp',
];

// Postcard scene: Cerulean Cape Ocean
export const POSTCARD_OCEAN = [
  'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS',
  'SSSSSWWWWWSSSSSSSSSSSSSSSSSSSSSSSSSSS',
  'SSSSWWWWWWWSSSSSSSSSSSSSSSSSSSSSSSSSS',
  'SSSSSWWWWWSSSSSSSSSSSSSSSSSSSSSSSSSSSS',
  'SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS',
  'RRRRRRRRWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
  'RRRRRRRRWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
  'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBb',
  'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBb',
  'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  'OOooOOooOOooOOooOOooOOooOOooOOooOOoo',
  'ooOOooOOooOOooOOooOOooOOooOOooOOooOO',
  'OOooOOooOOooOOooOOooOOooOOooOOooOOoo',
  'ooOOooOOooOOooOOooOOooOOooOOooOOooOO',
  'OOooOOooOOooOOooOOooOOooOOooOOooOOoo',
  'ooOOooOOooOOooOOooOOooOOooOOooOOooOO',
  'OOooOOooOOooOOooOOooOOooOOooOOooOOoo',
  'ooOOooOOooOOooOOooOOooOOooOOooOOooOO',
  'OOooOOooOOooOOooOOooOOooOOooOOooOOoo',
];

// Postcard scene: Mt. Moon Cave
export const POSTCARD_CAVE = [
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
  'KKKKKKKwwwKKKKKKKKKKKKwwKKKKKKKKKKK',
  'KKKKKKwWWwKKKKKKKKKKKwWWwKKKKKKKKKK',
  'KKKKKwWWWwKKKKKKKKKKwWWWwKKKKKKKKKK',
  'KKKKKwWWWwKKKKKKKKKKKwWwKKKKKKKKKKK',
  'KKKKKKwwwKKKKKKKKKKKKKKKKKKKKKKKKKK',
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
  'KKKKSSSSSSSSSSSSSSSSSSSSSSSSSSSKKKKK',
  'KKKSSSSSSSSSSSSSSSSSSSSSSSSSSSSSsKKK',
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
  'KKwwKKKKKKKKwwwwKKKKKKKKKwwwKKKKKKK',
  'KwWWwKKKKKKwWWWWwKKKKKKwWWWWwKKKKKK',
  'KwGGwKKKKKwGGGGGwKKKKKwGGGGGwKKKKKK',
  'KKwwKKKKKKKwwwwwKKKKKKKwwwwwKKKKKKK',
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
  'KKwWwKKRRKKKKKKKKKRRKKKKKKKKwWwKKKK',
  'KKwGwKKrRKKKKKKKKKrRKKKKKKKKwGwKKKK',
  'KKKwKKKrKKKKKKKKKKrKKKKKKKKKKwKKKKK',
  'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
];
