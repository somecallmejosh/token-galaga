// Manuscript line-art icons. All paths share viewBox="0 0 24 24",
// fill="none", stroke="currentColor". Designed to read at 16-96px.

export const ICON_PATHS = {
  // Decorative - manuscript fleurons & ornaments
  'fleuron-star': [
    // Four-point sparkle with thin diagonal cross
    'M12 3 C12.6 8 13.5 9 18 12 C13.5 15 12.6 16 12 21 C11.4 16 10.5 15 6 12 C10.5 9 11.4 8 12 3 Z',
    'M4.5 4.5 L7 7 M19.5 4.5 L17 7 M4.5 19.5 L7 17 M19.5 19.5 L17 17',
  ],
  'fleuron-leaf': [
    // Aldus leaf / hedera - twin curling leaves around a stem
    'M12 4 C9 7 6 9 6 12 C6 14.5 8 16 10 15 C11.5 14.2 12 12 12 10',
    'M12 4 C15 7 18 9 18 12 C18 14.5 16 16 14 15 C12.5 14.2 12 12 12 10',
    'M12 10 L12 20 M9.5 19 L12 20 L14.5 19',
  ],
  infinity: [
    'M7 12 C7 9.5 9 8.5 10.5 10 L13.5 14 C15 15.5 17 14.5 17 12 C17 9.5 15 8.5 13.5 10 L10.5 14 C9 15.5 7 14.5 7 12 Z',
  ],

  // Status
  check: ['M5 12.5 L10 17 L19 7'],
  xmark: ['M6 6 L18 18 M18 6 L6 18'],
  dots: [
    'M6 12 h0.01 M12 12 h0.01 M18 12 h0.01',
  ],
  circle: ['M12 5 A7 7 0 1 0 12 19 A7 7 0 1 0 12 5 Z'],

  // Level portraits
  bell: [
    'M6 16 V11 a6 6 0 1 1 12 0 V16',
    'M4.5 16 H19.5',
    'M10 19 a2 2 0 0 0 4 0',
    'M12 3 V5',
  ],
  signpost: [
    'M12 3 V21',
    'M5 6 H17 L19.5 8.5 L17 11 H5 Z',
    'M19 13 H8 L5.5 15.5 L8 18 H19 Z',
  ],
  key: [
    'M14.5 9.5 m-3.5 0 a3.5 3.5 0 1 0 7 0 a3.5 3.5 0 1 0 -7 0',
    'M11.5 11.5 L4 19 L4 21 H6 L6 19 H8 L8 17 H10 L10 14.5',
    'M15.5 8 h0.01',
  ],
  map: [
    'M3 6 L9 4 L15 6 L21 4 V18 L15 20 L9 18 L3 20 Z',
    'M9 4 V18',
    'M15 6 V20',
  ],
  log: [
    'M5 7 H19 A2.5 2.5 0 0 1 19 12 H5 A2.5 2.5 0 0 1 5 7 Z',
    'M5 12 H19 A2.5 2.5 0 0 1 19 17 H5 A2.5 2.5 0 0 1 5 12 Z',
    'M19 9.5 m-1 0 a1 1 0 1 0 2 0 a1 1 0 1 0 -2 0',
    'M19 14.5 m-1 0 a1 1 0 1 0 2 0 a1 1 0 1 0 -2 0',
  ],
} as const;

export type IconName = keyof typeof ICON_PATHS;

/* ----------------------------------------------------------
 * Pixel-art NPC portraits - 12×12 grid, rendered as <rect>s.
 * Each character below maps to a fill color in PORTRAIT_PALETTE.
 * The portrait keys mirror IconName so existing level data
 * (`portraitIcon: 'bell'` etc.) carries through unchanged.
 * ---------------------------------------------------------- */

export const PORTRAIT_PALETTE: Record<string, string | null> = {
  '.': null,
  K: '#050516',  // outline / shadow
  W: '#ffffff',  // eye sclera / highlight
  S: '#cdd9ff',  // alien skin
  M: '#8a9bcc',  // skin shadow
  D: '#2f4565',  // uniform navy
  R: '#ff3a3a',  // alarm red
  Y: '#ffe35a',  // beacon yellow
  G: '#34e389',  // signal green
  C: '#2dd4ff',  // navigator cyan
  O: '#ff9d3d',  // engineer orange
  P: '#ff5fbf',  // security magenta
};

export const PORTRAITS: Record<string, string[]> = {
  // Bramble the Bell-Keeper - alarm operator with red helmet + alert lamp
  bell: [
    '............',
    '....KRYK....',
    '...KRRRRK...',
    '..KRRRRRRK..',
    '..RRSSSSRR..',
    '..MSWKKWSM..',
    '..MSSSKSSM..',
    '..MSSSSSSM..',
    '..KSDDDDSK..',
    '..KKKKKKKK..',
    '...DDDDDD...',
    '..DDRWWRDD..',
  ],

  // Ash the Tavern Keeper - beacon keeper with yellow helmet + green LED
  signpost: [
    '.....G......',
    '....KYK.....',
    '...KYYYK....',
    '..KYYYYYK...',
    '.KYSSSSSSYK.',
    '.KSSWKKWSSK.',
    '.KSSSKKSSSK.',
    '.KSSSSSSSSK.',
    '.KSSGGGGSSK.',
    '..KKKKKKKK..',
    '...DDDDDD...',
    '..DYDDDYDD..',
  ],

  // Mira the Cartographer - navigator with cyan visor (no visible eyes)
  map: [
    '............',
    '....CCCC....',
    '...CCCCCC...',
    '..CCCCCCCC..',
    '..CCKKKKCC..',
    '.CWWWWWWWWC.',
    '.CCKKKKKKCC.',
    '..CSSSSSSC..',
    '..MSSSSSSM..',
    '..MMMMMMMM..',
    '...DDDDDD...',
    '..DDCCCCDD..',
  ],

  // Old Eddric the Builder - engineer with orange hard hat + soul-patch
  log: [
    '............',
    '...OOOOOO...',
    '..OOOOOOOO..',
    '..KOOOOOOK..',
    '.OKKKKKKKKO.',
    '..OSSSSSSO..',
    '..MSWKKWSM..',
    '..MSSSKSSM..',
    '..MSSDDDDM..',
    '..KKKKKKKK..',
    '...DDDDDD...',
    '..DOROORDD..',
  ],

  // Lyra Keeper of Gates - security officer with magenta hood + green visor
  key: [
    '............',
    '....PPPP....',
    '...PPPPPP...',
    '..PPPPPPPP..',
    '.PPPSSSSPPP.',
    '.PPSSSSSSPP.',
    '.PPGGGGGGPP.',
    '..PSSSKSSP..',
    '..PSSSSSSP..',
    '..KKKKKKKK..',
    '...DDDDDD...',
    '..DDGPPGDD..',
  ],
};

export type PortraitName = keyof typeof PORTRAITS;
export const PORTRAIT_NAMES = Object.keys(PORTRAITS) as PortraitName[];
export function isPortrait(name: string): name is PortraitName {
  return Object.prototype.hasOwnProperty.call(PORTRAITS, name);
}
