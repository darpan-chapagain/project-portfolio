// What the main character wears. Heads come from the hand-drawn hero frames; the clothes are
// built here from a few colours, so a new outfit is one line in OUTFITS.
import { flipped, makePerson, sprite, type Frames, type Pal, type Sprite } from '../game/art';
import { HERO_FRAMES } from '../game/heroes';

// Colours are the sprite letters in art.ts: w paper, H grey, G dark grey, y/Y yellow, b/B blue, r/R red, n/N green, c cream, o wood, s skin.
type Outfit = {
  /** top, its shade, and the shirt front (two pixels wide, three rows, then the hem) */
  top: string; shade: string; front: [string, string, string, string];
  legs: string; shorts?: boolean; shoes?: string;
  /** Extra pixels on the front view: x, y, rows ('.' clears, space keeps). */
  add?: [number, number, string[]][];
  blanket?: boolean;
};
const plain = (c: string): [string, string, string, string] => [c, c, c, c];
const OUTFITS: Record<string, Outfit> = {
  // studying and working from home: blue hoodie, headphones
  home: { top: 'b', shade: 'B', front: ['Bb', 'bb', 'bb', 'bb'], legs: 'G', add: [[4, 0, ['.RRRRRR', 'R      ']], [3, 1, ['R']], [2, 2, ['R']], [2, 5, ['kRRk', 'kRRk', 'kRRk']]] },
  // graduation: gown, cap and tassel
  gown: { top: 'B', shade: 'B', front: ['yB', 'yB', 'yB', 'yB'], legs: 'B', add: [[1, 0, ['..kkkkkkkk..', 'kBBBBBBBBBBk', 'kkkkkkkkkkkk']], [1, 3, ['y', 'y', 'y']]] },
  // customer support: green top, headset with a mic
  support: { top: 'n', shade: 'N', front: ['ww', 'nn', 'nn', 'nn'], legs: 'G', add: [[4, 0, ['.yyyyyy', 'y      ']], [3, 1, ['y']], [2, 2, ['y']], [2, 5, ['kyyk', 'kyyk', 'kyyk']], [5, 9, ['k']], [6, 10, ['ky']]] },
  // the outage, middle of the night: striped pyjamas and slippers
  pyjamas: { top: 'c', shade: 'b', front: ['bc', 'cc', 'bc', 'cc'], legs: 'c', shoes: 'r', add: [[4, 14, ['bbb']], [4, 16, ['bbb']], [4, 19, ['bb bb']]] },
  blanket: { top: 'r', shade: 'R', front: plain('r'), legs: 'c', shoes: 'r', blanket: true },
  // the bank: white shirt, red tie, lanyard
  office: { top: 'w', shade: 'H', front: ['wr', 'wr', 'wr', 'ww'], legs: 'G', shoes: 'G' },
  // leading the team: dark blazer, white shirt, yellow tie
  blazer: { top: 'G', shade: 'k', front: ['wy', 'wy', 'Gy', 'GG'], legs: 'G', shoes: 'G' },
  // a night at home: warm sweater
  sweater: { top: 'r', shade: 'R', front: ['rr', 'ww', 'rr', 'rr'], legs: 'b' },
  // the kitchen: tee and a red apron
  apron: { top: 'w', shade: 'H', front: plain('r'), legs: 'b', add: [[7, 18, ['rr']], [4, 18, ['rr']]] },
  // laundry day: the last clean tee and shorts
  laundry: { top: 'w', shade: 'H', front: plain('w'), legs: 'b', shorts: true },
  // Wright State green and gold
  raider: { top: 'n', shade: 'N', front: ['yn', 'yy', 'yn', 'nn'], legs: 'G' },
};

function dress(o: Outfit, pose: string): string[] {
  const src = HERO_FRAMES[`me:${pose}`], P = o.legs, S = o.shoes ?? 'w', M = o.top, D = o.shade, F = o.front;
  const grid = src.map((r) => [...r]);
  const put = (x: number, y: number, rows: string[]) => rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ' ' && grid[y + j]?.[x + i] !== undefined) grid[y + j][x + i] = c; }));
  if (pose.startsWith('back')) {
    const m = M.repeat(8);
    for (let y = 12; y < 17; y++) put(0, y, [o.blanket ? `k${D}${M.repeat(10)}${D}k` : `.k${D}${m}${D}k.`]);
    if (o.blanket) { put(0, 17, [`k${D}${M.repeat(10)}${D}k`]); put(0, 18, [`k${D}${M.repeat(10)}${D}k`, '.kkkkkkkkkkkk.']); }
    for (let y = o.blanket ? 20 : 18; y < 21; y++) put(0, y, [`...k${P}${P}kk${P}${P}k...`]);
  } else {
    put(0, 12, [`....kk${M}${M}${M}${M}k...`]);
    for (let j = 0; j < 4; j++) put(0, 13 + j, [`...k${D}${M}${M}k${M}k${F[j]}k.`]);
    put(0, 17, ['...kkkkskkkkk.']);
    if (pose === 'hug') put(0, 12, ['....kkkkkkkkkk', `...k${D}${M}k${M}${M}${M}${M}${M}${M}s`, `...k${D}${M}kkkkkkkk`]);
    for (let y = 18; y < 21; y++) { const l = o.shorts && y > 18 ? 's' : P; put(0, y, [`...k${l}${l}k${l}${l}k....`]); }
    put(0, 21, [`..kk${S}kkk${S}kk..`]);
    // running and jumping: the hero's own legs, in this outfit's colours
    if (pose === 'walkA' || pose === 'walkB' || pose === 'jump') for (let y = 18; y < 22; y++) grid[y] = [...src[y]].map((c) => (c === 'b' ? P : c === 'w' ? S : c));
    (o.add ?? []).forEach(([x, y, r]) => put(x, y, r));
  }
  return grid.map((r) => r.join(''));
}

export type Worn = { r: Frames; l: Frames; w: number; h: number; back: Sprite; backUp: Sprite };
let cache = new Map<string, Worn>(), from: Pal | null = null;
/** The main character in one outfit. 'jacket' is his own yellow one, with the backpack; add '+mask', '+tika' or '+mala'. */
export function wear(name: string, pal: Pal): Worn {
  if (from !== pal) { cache = new Map(); from = pal; }
  const hit = cache.get(name); if (hit) return hit;
  const [base, ...extra] = name.split('+');
  const mk = (rows: string[]) => sprite(rows, pal);
  let out: Worn;
  if (base === 'jacket') {
    const p = makePerson('me', pal, { mask: extra.includes('mask'), tika: extra.includes('tika') });
    out = { ...p, back: mk(HERO_FRAMES['me:back']), backUp: mk(HERO_FRAMES['me:backUp']) };
    if (extra.includes('mala')) {
      // a marigold garland, over the jacket
      const gar = (s: Sprite, left: boolean) => { const x = s.getContext('2d')!; [[6, 12], [7, 13], [7, 14], [8, 15], [9, 15], [10, 14], [10, 13], [10, 12]].forEach(([i, j], q) => { x.fillStyle = q % 2 ? '#ecd96f' : '#e08a3c'; x.fillRect(left ? 13 - i : i, j, 1, 1); }); };
      (['idle', 'cry', 'walkA', 'walkB', 'jump'] as const).forEach((k) => { gar(out.r[k], false); gar(out.l[k], true); });
    }
  } else {
    const o = OUTFITS[base], r = Object.fromEntries((['idle', 'cry', 'hug', 'walkA', 'walkB', 'jump'] as const).map((k) => [k, mk(dress(o, k))])) as unknown as Frames;
    const l = Object.fromEntries(Object.entries(r).map(([k, v]) => [k, flipped(v)])) as Frames;
    out = { r, l, w: 14, h: 22, back: mk(dress(o, 'back')), backUp: mk(dress(o, 'backUp')) };
  }
  cache.set(name, out); return out;
}
