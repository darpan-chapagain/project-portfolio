// The pictures for the side-scroller. Everything is drawn from code, in the site's palette.
import { bigText, flipped, H, HAND, iconSprites, makePerson, Pen, readPal, sprite, STAR, suitcase, W, type FrameSet, type Pal, type Sprite } from '../game/art';
import * as S from '../game/scenery';
import { himalaya, ocean, range, terrace, usa } from '../game/shots';
import { wear } from '../sketch/wardrobe';
import { ALL_SKILLS, CAST, LEVELS, ROWS, T, type Foe, type Level, type Tip } from './levels';
import { FLOOR, LIFE, lives, type World } from './world';

const FOES: Record<Foe, string[]> = {
  clock: ['..kk.....kk..', '.kyyk...kyyk.', '..kkkkkkkkk..', '.kwwwwkwwwwk.', 'kwkkwwkwwkkwk', 'kwwkkwkwkkwwk', 'kwwwwwkrrwwwk', 'kwwwkkkkkwwwk', '.kwwwwwwwwwk.', '..kkkkkkkkk..', '..kk.....kk..'],
  bug: ['..k........k..', '...k......k...', '....kkkkkk....', '..kkrrkkrrkk..', '.krrrrkkrrrrk.', 'krkkwrkkrwkkrk', 'krwkkrkkrkkwrk', 'krrrrrkkrrrrrk', '.kkkkkkkkkkkk.', '.k..k....k..k.'],
  file: ['kkkkkkkkkk..', 'kwwwwwwwkwk.', 'kwHHHHwwkkkk', 'kwwwwwwwwwwk', 'kkkwwwwwwkkk', 'kwwkkwwkkwwk', 'kwwrkwwkrwwk', 'kwwwwwwwwwwk', 'kwwwkkkkwwwk', 'kwwwwwwwwwwk', 'kkkkkkkkkkkk', '..kk....kk..'],
  ticket: ['kkkkkkkkkkkkkk', 'kyyyyyyyyyyyyk', 'kykkyyyyyykkyk', '.kyykyyyykyyk.', '.kyykyyyykyyk.', '.kyyyykkyyyyk.', 'kyyyykyykyyyyk', 'kkkkkkkkkkkkkk', '..kk......kk..'],
  deadline: ['...r..r..r...', '..ryrryrryr..', '.kkkkkkkkkkk.', '.krrrrrrrrrk.', '.kkkkkkkkkkk.', '.kwkwwwwwkwk.', '.kwwkkwkkwwk.', '.kwwkwwwkwwk.', '.kwwwwwwwwwk.', '.kwwkkkkkwwk.', '.kwwwwwwwwwk.', '.kkkkkkkkkkk.', '..kk.....kk..'],
};
type Skin = { sky: [string, string]; to?: [string, string]; dsky: [string, string]; dto?: [string, string]; top: string; body: string; alt: string; haze: string; dhaze: string };
const SKIN: Record<Level['look'], Skin> = {
  roofs: { sky: ['#9fcbe0', '#f5e6c0'], to: ['#7a74ab', '#eeb08a'], dsky: ['#141a30', '#2e3150'], dto: ['#12122a', '#4a2f4c'], top: '#c0674a', body: '#e6c093', alt: '#cf9f6f', haze: '#dbe3df', dhaze: '#262c46' },
  windows: { sky: ['#a8dbd8', '#eef5e4'], dsky: ['#0e2028', '#1b3c44'], top: '#5f7fa8', body: '#fbf8f0', alt: '#bccbd6', haze: '#d2ebe6', dhaze: '#17323a' },
  bank: { sky: ['#f2d594', '#fbf0d6'], dsky: ['#241c10', '#46371f'], top: '#d1a743', body: '#f1e6c9', alt: '#d9c79d', haze: '#f4e2b8', dhaze: '#392d1a' },
  belts: { sky: ['#b9cbe6', '#eff1ec'], dsky: ['#161b2a', '#2a3145'], top: '#4d483f', body: '#c4beb2', alt: '#a39c8e', haze: '#d6dfeb', dhaze: '#232a3c' },
  night: { sky: ['#262b52', '#5d5286'], to: ['#5b77b2', '#f6bb80'], dsky: ['#10132a', '#302b52'], dto: ['#3d4c7e', '#dd9566'], top: '#a14b37', body: '#8a728c', alt: '#6d5873', haze: '#4a4a78', dhaze: '#232545' },
  snow: { sky: ['#b7d5e8', '#f3f6f6'], dsky: ['#131d2c', '#304056'], top: '#ffffff', body: '#a98a6a', alt: '#8c6f52', haze: '#dce9f0', dhaze: '#223044' },
};
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const INK = '#1c1915', LEVELS_LOOK = LEVELS.map((l) => l().look);

export class View {
  p: Pen; x: CanvasRenderingContext2D; pal!: Pal; icons!: Record<string, Sprite>; people = new Map<string, FrameSet>(); foes!: Record<Foe, [Sprite, Sprite]>;
  coarse = matchMedia('(pointer: coarse)').matches; hand!: Sprite;
  star!: Sprite; heart!: Sprite; bag!: Sprite; planeImg!: Sprite; none = document.createElement('canvas'); skies = new Map<string, Sprite>(); photo!: Pal;
  constructor(public canvas: HTMLCanvasElement) { this.x = canvas.getContext('2d')!; this.p = new Pen(this.x); this.none.width = this.none.height = 1; this.theme(); }

  theme() {
    const pal = (this.pal = readPal()), solid = (this.photo = { ...pal, line: INK, fill: '#fbf8f0', red: '#d9674d' });
    this.icons = iconSprites(solid); this.people.clear(); this.skies.clear();
    this.foes = Object.fromEntries(Object.entries(FOES).map(([k, v]) => { const s = sprite(v, solid); return [k, [s, flipped(s)]]; })) as Record<Foe, [Sprite, Sprite]>;
    this.star = sprite(STAR, solid); this.bag = suitcase(solid); this.hand = sprite(HAND, { ...solid, fill: '#ffffff' });
    this.icons.momo = sprite(['.....kk.....', '...kkwwkk...', '..kwHwwHwk..', '.kwwHwwHwwk.', 'kwHwwHHwwHwk', 'kwwHwwwwHwwk', 'kwwwwwwwwwwk', '.kHHwwwwHHk.', '..kkkkkkkk..'], solid);
    this.heart = sprite(['.kk.kk.', 'krrkrrk', 'krrrrrk', 'krrrrrk', '.krrrk.', '..krk..', '...k...'], solid);
    this.planeImg = document.createElement('canvas'); this.planeImg.width = 66; this.planeImg.height = 30; S.plane(new Pen(this.planeImg.getContext('2d')!), pal, 2, 24, false, 0);
  }
  who(k: string) { let q = this.people.get(k); if (!q) { q = makePerson(k, this.pal); this.people.set(k, q); } return q; }
  tone(c: string) { return this.pal.dark ? mix(c, '#171a26', 0.45) : c; }

  private sky(l: Level, k: number, storm: number) {
    const s = SKIN[l.look], q = Math.round(k * 16) / 16, st = Math.round(storm * 8) / 8, key = `${l.look}${q}${st}`;
    let c = this.skies.get(key);
    if (!c) {
      const d = this.pal.dark, a = d ? s.dsky : s.sky, b = (d ? s.dto : s.to) ?? a, g = d ? ['#0a0e16', '#1d2430'] : ['#56617a', '#9aa3ad'];
      const top = mix(mix(a[0], b[0], q), g[0], st), low = mix(mix(a[1], b[1], q), g[1], st);
      c = document.createElement('canvas'); c.width = W; c.height = H; const p = new Pen(c.getContext('2d')!), N = 9, band = 150 / N;
      for (let y = 0; y < H; y++) { const f = Math.min(N - 0.01, y / band), i = Math.floor(f), m = f - i; p.c(mix(top, low, i / (N - 1))).h(0, W, y); if (i < N - 1 && m > 0.45) { p.c(mix(top, low, (i + 1) / (N - 1))); for (let x = (y * 3) % 4; x < W; x += m > 0.75 ? 2 : 4) p.px(x, y); } }
      if (this.skies.size > 24) this.skies.clear(); this.skies.set(key, c);
    }
    this.x.drawImage(c, 0, 0);
  }

  private back(w: World, k: number) {
    const { p, pal, x } = this, l = w.lv, s = SKIN[l.look], d = pal.dark, haze = d ? s.dhaze : s.haze, cam = w.cam, t = w.clock;
    const row = (step: number, par: number, seed: number, fn: (sx: number, h: number, h2: number) => void) => { const off = cam * par; for (let i = Math.floor(off / step) - 1; i * step - off < W + step; i++) fn(Math.round(i * step - off), S.hash(i + seed), S.hash(i * 3.7 + seed)); };
    const soft = mix(haze, d ? '#ffffff' : '#1c1915', d ? 0.12 : 0.22);
    if (l.look === 'night') {
      p.c('#fbf8f0'); for (let i = 0; i < 70; i++) if (S.hash(i + Math.floor(t * 2)) > 0.12) { x.globalAlpha = Math.max(0, 1 - k * 1.5); p.px(S.hash(i * 3.3) * W, S.hash(i * 9.1) * 92); } x.globalAlpha = 1;
      const sy = 118 - Math.max(0, k - 0.45) * 95; p.c('#fff0b8').disc(226, Math.round(sy), 19); p.c('#f7d774').disc(226, Math.round(sy), 15);
    } else if (l.look !== 'windows') { p.c(d ? '#e8e1d1' : '#f7d774').disc(270, 30 + (l.look === 'roofs' ? k * 40 : 0), 11); }
    if (l.look === 'roofs' || l.look === 'night') { range(p, pal, 122, 52, 3.1, cam * 0.12, { snow: true, line: soft, rock: soft, fill: haze }); p.c(haze).rect(0, 122, W, 30); }
    else row(170, 0.1, 4, (sx, h) => S.cloud(p, pal, sx + 20, 22 + h * 34, 1, soft));
    if (l.look === 'roofs' || l.look === 'night') row(38, 0.35, 11, (sx, h, h2) => { const hh = 18 + h * 26, c = mix(haze, '#b98a6a', d ? 0.18 : 0.34); p.c(c).rect(sx, 144 - hh, 31, hh); p.c(mix(c, '#7a3d2c', 0.35)).rect(sx - 2, 142 - hh, 35, 3); p.c(l.look === 'night' || k > 0.55 || d ? '#ecd96f' : soft); if (h2 > 0.35) p.rect(sx + 6, 152 - hh, 5, 6); if (h > 0.4) p.rect(sx + 19, 152 - hh, 5, 6); });
    if (l.look === 'windows') row(118, 0.28, 7, (sx, h, h2) => { const y = 26 + h * 48, ww = 62 + h2 * 24; p.c(haze).rect(sx, y, ww, 42); p.c(soft).box(sx, y, ww, 42); p.rect(sx, y, ww, 6); for (let i = 0; i < 4; i++) p.h(sx + 6, sx + 14 + S.hash(i + h * 9) * (ww - 24), y + 13 + i * 7); });
    if (l.look === 'bank' || l.look === 'belts') for (const [par, st, tint] of [[0.16, 30, 0.1], [0.36, 42, 0.24]] as const) row(st, par, par * 90, (sx, h, h2) => { const hh = 32 + h * 58 - par * 40, c = mix(haze, d ? '#8b93a8' : '#6a7488', tint); p.c(c).rect(sx, 144 - hh, st - 6, hh); p.c(mix(c, d ? '#ecd96f' : '#ffffff', d ? 0.5 : 0.4)); for (let y = 0; y < hh - 8; y += 8) for (let q = 0; q < st - 14; q += 7) if (S.hash(sx * 0 + h2 * 90 + y * 3 + q) > 0.42) p.rect(sx + 4 + q, 150 - hh + y, 3, 4); });
    if (l.look === 'snow') { row(90, 0.14, 3, (sx, h) => p.c(mix(haze, '#ffffff', d ? 0.06 : 0.5)).disc(sx + 40, 176, Math.round(52 + h * 20))); row(26, 0.4, 9, (sx, h) => { const y = 144, hh = 22 + h * 22, c = mix(haze, '#3f6a3c', d ? 0.45 : 0.5); for (let i = 0; i < 3; i++) p.tri(sx + 10, y - hh + i * hh * 0.24, sx + 1 - i * 2, y - hh * 0.55 + i * hh * 0.24, sx + 19 + i * 2, y - hh * 0.55 + i * hh * 0.24, c); p.c('#ffffff'); p.rect(sx + 9, y - hh, 3, 2); }); }
  }

  private tiles(w: World) {
    const { p, x } = this, l = w.lv, s = SKIN[l.look], top = this.tone(s.top), body = this.tone(s.body), alt = this.tone(s.alt), t = w.clock;
    const c0 = Math.floor(w.cam / T), c1 = c0 + 21;
    for (let c = c0; c <= c1; c++) for (let r = 0; r < ROWS; r++) {
      const v = w.cell(c, r); if (!v || c >= l.cols) continue;
      const bump = w.bumps.find((b) => b.c === c && b.r === r), X = Math.round(c * T - w.cam), Y = r * T - (bump ? Math.round(Math.sin((bump.t / 0.18) * Math.PI) * 6) : 0);
      const open = (dc: number, dr: number) => { const q = w.cell(c + dc, r + dr); return !q || q === 2; };
      if (v === 1 || v === 8 || v === 9 || v === 10) {
        p.c(body).rect(X, Y, T, T); p.c(alt);
        if (l.look === 'roofs' || l.look === 'night') { p.h(X, X + 15, Y + 7); p.h(X, X + 15, Y + 15); p.v(X + ((r + c) % 2 ? 4 : 11), Y + 8, Y + 15); if (r === 10 && S.hash(c * 5.3) > 0.72) p.panel(X + 3, Y + 1, 10, 11, l.look === 'night' || this.pal.dark ? '#ecd96f' : '#7f97a8', INK); }
        else if (l.look === 'windows') { const n = 5 + S.hash(c * 3 + r) * 9; p.h(X + 2, X + 2 + n, Y + 9); p.h(X + 2, X + 2 + n * 0.6, Y + 14); }
        else if (l.look === 'bank') { p.v(X + 3, Y, Y + 15); p.v(X + 7, Y, Y + 15); p.v(X + 12, Y, Y + 15); }
        else if (l.look === 'belts') { p.v(X, Y, Y + 15); p.h(X, X + 15, Y + 15); p.rect(X + 3, Y + 10, 2, 2); p.rect(X + 11, Y + 10, 2, 2); }
        else { p.rect(X + S.hash(c * 7 + r) * 12, Y + 5 + S.hash(c + r * 5) * 7, 3, 2); }
        if (open(0, -1)) {
          p.c(top).rect(X, Y, T, 5); p.c(INK).h(X, X + 15, Y);
          if (l.look === 'roofs' || l.look === 'night') { p.c(mix(top, INK, 0.35)); for (let i = 0; i < 16; i += 4) p.v(X + i, Y + 1, Y + 4); p.h(X, X + 15, Y + 5); }
          else if (l.look === 'windows') { p.c(INK).h(X, X + 15, Y + 6); if (open(-1, 0)) ['#d9674d', '#ecd96f', '#8fb487'].forEach((q, i) => p.c(q).rect(X + 3 + i * 4, Y + 2, 2, 2)); }
          else if (l.look === 'snow') { p.c(top).disc(X + 4, Y + 5, 3); p.disc(X + 12, Y + 5, 3); }
          else p.c(INK).h(X, X + 15, Y + 5);
          if (v === 8 || v === 9) { p.c('#ecd96f'); const o = Math.floor(t * 46) % 8, d = v === 8 ? 1 : -1; for (let i = 0; i < 2; i++) { const q = X + ((((i * 8 + d * o) % 16) + 16) % 16); p.px(q, Y + 1); p.px(q + d, Y + 2); p.px(q + d * 2, Y + 3); p.px(q + d, Y + 4); } }
        }
        p.c(INK); if (open(-1, 0)) p.v(X, Y, Y + 15); if (open(1, 0)) p.v(X + 15, Y, Y + 15);
      } else if (v === 2) { p.c(top).rect(X, Y, T, 5); p.c(INK).h(X, X + 15, Y); p.h(X, X + 15, Y + 5); if (open(-1, 0)) p.v(X, Y, Y + 5); if (open(1, 0)) p.v(X + 15, Y, Y + 5); }
      else if (v === 3) { p.panel(X, Y, T, T, this.tone('#cf7d5d'), INK); p.c(INK).h(X, X + 15, Y + 7); p.v(X + 7, Y, Y + 7); p.v(X + 4, Y + 7, Y + 15); p.v(X + 11, Y + 7, Y + 15); }
      else if (v === 4) { const g = Math.floor(t * 3 + c) % 5 === 0; const sk = l.items.get(r * l.cols + c)?.kind === 'skill'; if (sk) { const o = Math.floor(t * 3 + c) % 2; p.c('#fbf8f0').box(X - 1 - o, Y - 1 - o, T + 2 + o * 2, T + 2 + o * 2); } p.panel(X, Y, T, T, sk ? (g ? '#c6e2c0' : '#8fb487') : g ? '#fff0b8' : '#ecd96f', INK); p.c(sk ? '#5f8a5a' : '#c4a43c'); for (const [i, j] of [[2, 2], [13, 2], [2, 13], [13, 13]]) p.px(X + i, Y + j); bigText(p.c(INK), '?', X + 5, Y + 3, 2); }
      else if (v === 5) { p.panel(X, Y, T, T, this.tone('#b9b3a7'), INK); p.c(INK); for (const [i, j] of [[2, 2], [13, 2], [2, 13], [13, 13]]) p.px(X + i, Y + j); }
      else { p.panel(X - 1, Y - 1, T + 2, T + 2, v === 7 ? '#8fb487' : '#fbf8f0', INK); x.drawImage(this.icons.bank, X + 8 - Math.floor(this.icons.bank.width / 2), Y + 8 - Math.floor(this.icons.bank.height / 2)); if (v === 6 && Math.floor(t * 3) % 2) p.c('#d9674d').rect(X + 12, Y - 3, 4, 4); }
    }
  }

  private big(s: Sprite, cx: number, feet: number, k: number, kx = k) { this.x.imageSmoothingEnabled = false; this.x.drawImage(s, Math.round(cx - (s.width * kx) / 2), Math.round(feet - s.height * k), Math.round(s.width * kx), Math.round(s.height * k)); }

  private things(w: World) {
    const { p, pal, x } = this, t = w.clock, X = (v: number) => Math.round(v - w.cam);
    for (const e of w.ents) {
      const sx = X(e.x); if (sx < -170 || sx > W + 60) continue;
      if (e.k === 'deco') { x.save(); x.translate(0, -2); if (['stupa', 'familyhome', 'tree'].includes(e.type)) S.prop(p, pal, e.type, sx, t, 0, w.cine?.kind === 'home' ? { lit: w.cine.lit, door: w.cine.open ? 1 : 0 } : { lit: w.dawn ? [] : [1, 3], door: 0, figures: !w.dawn }); else S.building(p, pal, e.type, sx, e.sign ?? '', e.note, t, 0); x.restore(); }
    }
    // the flag pole, or the plane
    const end = X(w.lv.end * T);
    if (end < W + 120) {
      if (w.lv.plane) x.drawImage(this.planeImg, 0, 0, 66, 30, end - 6, FLOOR - 58, 132, 60);
      else {
        const cols = ['#5f7fa8', '#fbf8f0', '#d9674d', '#8fb487', '#ecd96f'];
        for (const side of [-1, 1]) for (let i = 1; i < 13; i++) { const u = i / 13, fx = end + side * u * 66, fy = 42 + u * 102 + Math.sin(u * Math.PI) * 9; p.c(INK).px(fx, fy); p.px(fx - side * 2.5, fy - 4); p.panel(fx - 3, fy, 7, 8 + Math.round(Math.sin(t * 5 + i)), cols[i % 5], INK); }
        p.c('#c98a3e').rect(end - 1, 40, 4, 104); p.c(INK).v(end - 2, 40, 144); p.v(end + 3, 40, 144); p.panel(end - 5, 134, 12, 10, this.tone('#b9b3a7'), INK); p.c('#ecd96f').disc(end + 1, 37, 4); p.c(INK).circle(end + 1, 37, 4);
      }
    }
    this.sign('me', X(28), FLOOR + 7);
    for (const e of w.ents) if (((e.k === 'talk' || e.k === 'mate') && e.who) || (e.k === 'hug' && e.out && !e.walk)) this.sign((e as { who: string }).who, X(e.x), e.y + 7);
    for (const e of w.ents) {
      const sx = X(e.x); if (sx < -60 || sx > W + 60) continue;
      if (e.k === 'star') { if (!e.got) { const k = Math.abs(Math.cos(t * 3 + e.x * 0.02)); this.big(this.star, sx, e.y + this.star.height / 2 + Math.sin(t * 3 + e.x * 0.03) * 1.5, 1, Math.max(0.25, k)); } }
      else if (e.k === 'lift') { p.panel(sx, e.y, e.w, 7, '#ecd96f', INK); p.c(INK); for (let i = 5; i < e.w; i += 8) p.rect(sx + i, e.y + 3, 3, 1); p.c('#d9674d').rect(sx + 2, e.y + 7, 3, 3); p.rect(sx + e.w - 5, e.y + 7, 3, 3); }
      else if (e.k === 'spring') { const c = e.t < 0.14 ? 4 : 0; p.c(INK); for (let i = 0; i < 3; i++) p.line(sx - 6, e.y - 1 - i * 2, sx + 6, e.y - 2 - i * 2); p.panel(sx - 8, e.y - 9 + (e.t < 0.05 ? 3 : -c), 17, 4, '#d9674d', INK); }
      else if (e.k === 'mate' || e.k === 'talk') { if (e.who) { const q = this.who(e.who), f = w.p.x > e.x ? q.r : q.l, dip = e.k === 'mate' && e.t < 0.15 ? 3 : 0; this.big(f[e.k === 'mate' && e.t < 0.6 ? 'jump' : 'idle'], sx, e.y + dip, 1 - dip * 0.05, 1); if (e.k === 'mate') { p.c('#ecd96f'); const y = e.y - 27 - Math.abs(Math.sin(t * 4)) * 4; for (let i = 0; i < 4; i++) p.h(sx - 3 + i, sx + 3 - i, y + i); } } }
      else if (e.k === 'hug') { if (!e.out) continue; if (e.walk) { const q = this.who(e.who); this.big(q.r[Math.floor(t * 8 + e.at) % 2 ? 'walkA' : 'walkB'], sx, e.y, 1); continue; } if (w.cine?.cheer) { const q = this.who(e.who), up = Math.round(Math.abs(Math.sin(t * 7 + e.at)) * 7); this.big(q.r[up > 2 ? 'jump' : 'cry'], sx, e.y - up, 1); this.tears(sx + 2, e.y - up - q.h + 8, e.x); x.drawImage(this.heart, sx - 3, Math.round(e.y - q.h - 16 + Math.sin(t * 3 + e.at) * 3)); continue; } const q = this.who(e.who), hug = e.done && w.p.hug > 0 && Math.abs(w.p.x - e.x) < 20; this.big(q.l[hug ? 'hug' : 'cry'], sx, e.y + Math.round(Math.abs(Math.sin(t * 6 + e.x))), 1); this.tears(sx - 4, e.y - q.h + 8, e.x); if (e.done) x.drawImage(this.heart, sx - 3, Math.round(e.y - q.h - 12 + Math.sin(t * 3) * 2)); }
      else if (e.k === 'card') { if (!e.got) this.postcard(sx, e.y + Math.sin(t * 2) * 2, w.n); }
      else if (e.k === 'tip') this.tip(e.what, sx, e.y, t);
      else if (e.k === 'foe') {
        const s = this.foes[e.look][e.vx > 0 ? 1 : 0];
        if (e.dead) { if (e.dead < 0.3) this.big(s, sx, e.y, 0.3, 1.2); continue; }
        if (e.fly) { const f = Math.round(Math.sin(t * 16) * 4); for (const d of [-1, 1]) p.tri(sx + d * 6, e.y - 8, sx + d * 14, e.y - 13 + f, sx + d * 13, e.y - 5 + f, '#fbf8f0', INK); }
        this.big(s, sx, e.y - (e.fly ? 0 : Math.round(Math.abs(Math.sin(e.t * 9)) * 2)), 1.15);
      }
    }
  }

  private tears(x: number, y: number, seed: number) { for (let i = 0; i < 2; i++) { const k = (this.clock * 1.1 + i * 0.5 + seed * 0.13) % 1; this.p.c('#7fb6ea').rect(x + i * 4, y + k * 12, 1, 3); } }
  clock = 0;

  private boss(w: World) {
    const b = w.boss; if (!b || b.dead > 1.1) return;
    const { p, x } = this, sx = Math.round(b.x - w.cam), t = w.clock, hit = b.safe > 0.9 || b.chip > 0.12, sh = hit || b.dead ? Math.round(Math.sin(t * 60) * 3) : 0;
    x.globalAlpha = b.safe > 0 && Math.floor(t * 14) % 2 ? 0.45 : 1;
    if (b.kind === 'clock') this.big(this.foes.clock[0], sx + sh, b.y, b.st === 'in' && b.y >= FLOOR ? 2.7 + Math.sin(b.t * 9) * 0.12 : 3.1, 3);
    else if (b.kind === 'deadline') this.big(this.foes.deadline[b.vx > 0 ? 1 : 0], sx + sh + (b.st === 'in' && b.t > 0.4 ? Math.round(Math.sin(t * 50) * 2) : 0), b.y, b.st === 'stuck' ? 2.6 : 3, b.st === 'charge' ? 3.3 : 3);
    else if (b.kind === 'outage') {
      const y = Math.round(b.y - 12), c = '#6b7488'; for (const [dx, dy, r] of [[-15, 2, 10], [15, 2, 10], [-5, -5, 13], [7, -3, 12], [0, 4, 11]]) { p.c(INK).disc(sx + sh + dx, y + dy, r + 1); } for (const [dx, dy, r] of [[-15, 2, 10], [15, 2, 10], [-5, -5, 13], [7, -3, 12], [0, 4, 11]]) p.c(c).disc(sx + sh + dx, y + dy, r);
      p.c('#fbf8f0').rect(sx + sh - 11, y - 3, 7, 6); p.rect(sx + sh + 5, y - 3, 7, 6); p.c('#d9674d').rect(sx + sh - 8, y - 1, 3, 4); p.rect(sx + sh + 6, y - 1, 3, 4); p.c(INK).line(sx + sh - 13, y - 7, sx + sh - 4, y - 3); p.line(sx + sh + 13, y - 7, sx + sh + 4, y - 3); p.rect(sx + sh - 5, y + 7, 11, 2);
    } else if (b.kind === 'records') {
      for (let i = 0; i < lives(b) || (b.dead && i < 1); i++) { const y = b.y - 14 * (i + 1), o = sh + Math.round(Math.sin(t * 3 + i) * 1.5); p.panel(sx - 17 + o, y, 34, 15, i % 2 ? '#9fb0c4' : '#86a3c7', INK); p.c(INK).rect(sx - 5 + o, y + 5, 10, 2); }
      const y = b.y - b.h; p.panel(sx - 14 + sh, y - 3, 28, 12, '#fbf8f0', INK); p.c(INK).rect(sx - 8 + sh, y + 2, 3, 3); p.rect(sx + 6 + sh, y + 2, 3, 3); p.line(sx - 11 + sh, y - 1, sx - 4 + sh, y + 1); p.line(sx + 11 + sh, y - 1, sx + 4 + sh, y + 1);
    } else for (const [i, q] of w.bossParts().entries()) { const o = Math.round(Math.abs(Math.sin(t * 9 + i)) * 2); this.big(this.foes.ticket[b.vx > 0 ? 1 : 0], q.x - w.cam + sh, q.y - o, 1.9, 1.35); }
    x.globalAlpha = 1;
    if (!b.dead) { const n = 3 * LIFE; p.c(INK).rect(159 - n * 4, 22, n * 8 + 2, 8); for (let i = 0; i < n; i++) p.c(i < b.hp ? '#d9674d' : '#b9b3a7').rect(160 - n * 4 + i * 8 + (i % LIFE ? 0 : 1), 23, i % LIFE ? 7 : 6, 6); }
  }

  private hero(w: World) {
    const q = w.p, o = wear(w.outfit, this.pal), t = w.clock; if ((q.inv > 0 && Math.floor(t * 16) % 2 && w.mode === 'run') || w.cine?.hidden) return;
    if (w.lv.look === 'night' && w.dawn) this.big(this.bag, q.x - w.cam - q.face * 9, q.y - (q.on ? 0 : 2), 1);
    if (q.momo > 0 && (q.momo > 1.5 || Math.floor(t * 10) % 2)) { const c = ['#ecd96f', '#d9674d', '#8fb487', '#86a3c7']; for (let i = 0; i < 10; i++) { const a = i * 0.628 + t * 5; this.p.c(c[i % 4]).rect(q.x - w.cam + Math.cos(a) * 13, q.y - 11 + Math.sin(a) * 15, 3, 3); } for (let i = 1; i < 4; i++) { this.x.globalAlpha = 0.34 - i * 0.08; const g = wear(w.outfit, this.pal); this.big((q.face > 0 ? g.r : g.l)[q.on ? 'walkA' : 'jump'], q.x - w.cam - q.vx * 0.045 * i, q.y, 1); } this.x.globalAlpha = 1; }
    const face = w.spin > 0 ? (Math.floor(t * 18) % 2 ? 1 : -1) : q.face, f = face > 0 ? o.r : o.l;
    const pose = q.hug > 0 ? 'hug' : w.mode === 'pole' && w.t < 0.65 ? 'hug' : !q.on ? 'jump' : Math.abs(q.vx) > 10 || (w.mode === 'pole' && w.t > 2.2 && w.n < LEVELS.length - 1) ? (Math.floor(q.step / 9) % 2 ? 'walkA' : 'walkB') : 'idle';
    this.big(f[pose], q.x - w.cam, q.y, 1 - q.squash, 1 + q.squash * 0.8);
    if (q.hug > 0 || (w.lv.look === 'night' && w.outfit.includes('tika') && w.mode === 'run')) this.tears(q.x - w.cam + 2, q.y - 14, 3);
    if (w.spin > 0) { this.p.c('#ecd96f'); for (let i = 0; i < 8; i++) { const a = i * 0.785 + t * 9, r = 12 + (0.7 - w.spin) * 26; this.p.rect(q.x - w.cam + Math.cos(a) * r, q.y - 11 + Math.sin(a) * r, 2, 2); } }
  }

  /** A name sign on the ground, under a character's feet. */
  private sign(who: string, x: number, y: number) {
    const c = CAST[who]; if (!c) return; const { p } = this, n = Math.max(c[0].length, c[1]?.length ?? 0) * 4 + 5, h = c[1] ? 17 : 11;
    p.panel(Math.round(x - n / 2), y, n, h, '#fbf8f0', INK); p.c(INK).text(c[0], x + 0.5, y + 3, 'center'); if (c[1]) p.c('#7d7668').text(c[1], x + 0.5, y + 10, 'center');
  }

  /** A postcard from each level: a little view, a stamp, a wax-red edge. */
  postcard(x: number, y: number, n: number, p = this.p) {
    const s = SKIN[LEVELS_LOOK[n]], X = Math.round(x - 10), Y = Math.round(y - 7);
    p.panel(X, Y, 20, 14, '#fbf8f0', INK); p.c(s.sky[0]).rect(X + 2, Y + 2, 16, 10); p.tri(X + 3, Y + 11, X + 8, Y + 5, X + 13, Y + 11, s.body); p.c(s.top).h(X + 2, X + 17, Y + 11); p.c('#d9674d').rect(X + 14, Y + 3, 3, 3);
  }

  /** The last scene: a phone call, Ohio on the left, home on the right. */
  private call(w: World) {
    const { p, pal, x } = this, t = w.clock, c = w.cine!, ring = c.t < 2.2, half = 160;
    const sky = (x0: number, a: string, b: string) => { for (let i = 0; i < 9; i++) p.c(mix(a, b, i / 8)).rect(x0, i * 17, half, 17); };
    // evening in Ohio
    sky(0, pal.dark ? '#10132a' : '#3c4a7c', pal.dark ? '#3a3558' : '#b99bb0');
    p.c('#fbf8f0'); for (let i = 0; i < 26; i++) p.px(S.hash(i * 3.3) * 158, 14 + S.hash(i * 9.1) * 56);
    for (let i = 0; i < 7; i++) { const tx = 4 + i * 25, hh = 28 + S.hash(i) * 22; for (let j = 0; j < 3; j++) p.tri(tx, 150 - hh + j * hh * 0.24, tx - 9 - j * 2, 150 - hh * 0.55 + j * hh * 0.24, tx + 9 + j * 2, 150 - hh * 0.55 + j * hh * 0.24, pal.dark ? '#22372f' : '#4d6d5c'); }
    p.c(this.tone('#ffffff')).rect(0, 146, half, 34); p.c(INK).h(0, half, 146);
    const me = wear(w.outfit, pal); this.big(me.r.idle, 76, 152, 2.4);
    // the next morning in Kathmandu
    x.save(); x.beginPath(); x.rect(half, 0, half, H); x.clip();
    sky(half, pal.dark ? '#33507e' : '#8fc3de', pal.dark ? '#b9796a' : '#f8dfb4'); p.c('#fff0b8').disc(292, 50, 13); p.c('#f7d774').disc(292, 50, 10);
    range(p, pal, 132, 44, 3.1, 0, { snow: true, line: pal.dark ? '#57608a' : '#8fa3b5', rock: pal.dark ? '#4a5078' : '#b4c4cf', fill: pal.dark ? '#2e3558' : '#d3dfe4' });
    p.c(this.tone('#c0674a')).rect(half, 146, half, 34); p.c(INK).h(half, W, 146); for (let q = half; q < W; q += 8) p.v(q, 146, 150);
    const fam = ['hajurbuwa', 'aama', 'bhai', 'buwa', 'hajuraama'], up = (i: number) => (c.cheer ? Math.round(Math.abs(Math.sin(t * 7 + i)) * 6) : 0);
    [0, 4, 3, 1, 2].forEach((i) => { const q = this.who(fam[i]), X = [181, 207, 234, 262, 290][i], tag = CAST[fam[i]][1]!, n = tag.length * 4 + 5; p.panel(Math.round(X - n / 2), 156, n, 11, '#fbf8f0', INK); p.c(INK).text(tag, X + 0.5, 159, 'center'); this.big(q.l[up(i) > 2 ? 'jump' : 'idle'], X, 152 - up(i), i === 1 || i === 2 ? 2 : 1.75); if (c.cheer) x.drawImage(this.heart, X - 3, Math.round(152 - q.h * 2 - 16 + Math.sin(t * 3 + i) * 3)); });
    x.restore(); p.c(INK).rect(half - 2, 0, 4, H);
    // both phones, and the line between them
    for (const [X, Y] of [[92, 126], [219, 126]]) { const o = ring ? Math.round(Math.sin(t * 40)) : 0; this.big(this.icons.phone, X + o, Y, 1); if (ring && Math.floor(t * 4) % 2) { p.c('#ecd96f').circle(X, Y - 6, 10); p.circle(X, Y - 6, 13); } }
    const lab = (s: string, X: number) => { const n = s.length * 4 + 7; p.panel(X - n / 2, 18, n, 11, '#fbf8f0', INK); p.c(INK).text(s, X, 21, 'center'); }; lab('FAIRBORN', 80); lab('KATHMANDU', 240);
    if (ring) { p.panel(112, 34, 97, 15, '#ecd96f', INK); p.c(INK).text('CALLING HOME' + '.'.repeat(1 + (Math.floor(t * 3) % 3)), 118, 39); }
  }

  /** Small pictures for the end screen. */
  chip(kind: 'skill' | 'card', i: number) {
    const c = document.createElement('canvas'); if (kind === 'skill') { const s = this.icons[ALL_SKILLS[i].icon]; c.width = s.width; c.height = s.height; c.getContext('2d')!.drawImage(s, 0, 0); } else { c.width = 20; c.height = 14; this.postcard(10, 7, i, new Pen(c.getContext('2d')!)); } return c;
  }

  /** The controls, drawn where you need them: keys on a computer, a tapping hand on a phone. */
  private tip(what: Tip, x: number, y: number, t: number) {
    const { p } = this, on = t % 1.3 < 0.5, cap = (s: string, cx: number, w: number, down: boolean) => { const d = down ? 2 : 0; p.c(INK).rect(cx - w / 2, y + 3, w, 14); p.panel(cx - w / 2, y + d, w, 14, down ? '#ecd96f' : '#fbf8f0', INK); if (s) p.c(INK).text(s, cx + 0.5, y + 5 + d, 'center'); };
    if (what === 'run') {
      cap('', x - 9, 16, false); cap('', x + 9, 16, on); const d = on ? 2 : 0;
      for (let i = 0; i < 4; i++) { p.c(INK).v(x - 11 + i, y + 7 - i, y + 7 + i); p.v(x + 11 - i, y + 7 - i + d, y + 7 + i + d); }
    } else cap(this.coarse ? what : what === 'jump' ? 'SPACE' : what === 'sprint' ? 'SHIFT' : 'F', x, this.coarse ? 32 : what === 'throw' ? 16 : 40, on);
    if (this.coarse) this.big(this.hand, x + (what === 'run' ? 11 : 8), y + 26 + (on ? 0 : 5), 1.3);
    if (!this.coarse) p.c(this.pal.dark ? '#fbf8f0' : INK).text(what === 'sprint' ? 'HOLD: SPRINT' : what === 'throw' ? 'THROW A PLANE' : what === 'jump' ? 'HOLD: HIGHER' : 'RUN', x, y + 21, 'center');
  }

  private shots(w: World) {
    const { p } = this;
    for (const s of w.shots) {
      const X = Math.round(s.x - w.cam), Y = Math.round(s.y);
      if (s.k === 'plane') { const d = Math.sign(s.vx); p.tri(X + d * 6, Y, X - d * 5, Y - 4, X - d * 3, Y + 1, '#fbf8f0', INK); p.tri(X + d * 6, Y, X - d * 3, Y + 1, X - d * 5, Y + 4, '#b9b3a7', INK); }
      else if (s.k === 'wave') { for (let i = 0; i < 3; i++) { p.c(i ? '#ecd96f' : INK); const h = 10 - i * 3; p.tri(X - 6 + i * 2, FLOOR, X + 6 - i * 2, FLOOR, X + Math.sign(s.vx) * 3, FLOOR - h, i ? '#ecd96f' : INK); } }
      else if (s.k === 'file') this.big(this.foes.file[0], X, Y + 7, 1.1);
      else if (s.k === 'bolt') {
        if (s.t < 0.75) { p.c('#d9674d'); if (Math.floor(s.t * 12) % 2) for (let y = 70; y < FLOOR; y += 8) p.rect(X, y, 2, 4); p.tri(X - 6, FLOOR - 12, X + 7, FLOOR - 12, X, FLOOR - 4, '#d9674d', INK); }
        else { let x0 = X; for (let y = 40; y < FLOOR; y += 13) { const x1 = X + Math.round((S.hash(y + Math.floor(s.t * 40)) - 0.5) * 16); for (let o = -2; o < 3; o++) { p.c(Math.abs(o) < 2 ? '#fff0b8' : '#ecd96f').line(x0 + o, y, x1 + o, y + 13); } x0 = x1; } p.c('#fff0b8').disc(X, FLOOR - 2, 8); }
      }
    }
  }

  private flight(w: World) {
    const { p, pal, x } = this, f = w.fly, t = w.clock;
    if (f.part === 0) himalaya(p, pal, t, f.k, this.none); else if (f.part === 1) ocean(p, pal, t, f.k, this.none); else usa(p, pal, t, f.k, this.planeImg);
    // morning light over the paper drawings, to match the coloured levels
    const lit = f.part === 0 ? ['#9db8dd', '#ffd3a6'] : f.part === 1 ? ['#a6d4ec', '#e6f0dc'] : ['#ffcf9e', '#ffe9c4'], g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, pal.dark ? '#0f1c38' : lit[0]); g.addColorStop(1, pal.dark ? '#3a2438' : lit[1]); x.globalCompositeOperation = pal.dark ? 'screen' : 'multiply'; x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
    if (f.part < 2) {
      for (const s of f.stars) if (s.on) this.big(this.star, s.x, s.y + 8, 1.5, 1.5 * Math.max(0.25, Math.abs(Math.cos(t * 3 + s.x * 0.01))));
      for (const s of f.storms) { for (const [dx, r] of [[-11, 8], [0, 12], [11, 8]]) p.c(INK).disc(Math.round(s.x + dx), Math.round(s.y), r + 1); for (const [dx, r] of [[-11, 8], [0, 12], [11, 8]]) p.c('#6b7488').disc(Math.round(s.x + dx), Math.round(s.y), r); p.c('#ecd96f').line(s.x, s.y + 8, s.x - 4, s.y + 15); p.line(s.x - 4, s.y + 15, s.x + 2, s.y + 15); p.line(s.x + 2, s.y + 15, s.x - 2, s.y + 22); }
      if (!(f.inv > 0 && Math.floor(t * 16) % 2)) { x.save(); x.translate(92, f.y); x.rotate(Math.max(-0.22, Math.min(0.22, f.vy * 0.002))); x.imageSmoothingEnabled = false; x.drawImage(this.planeImg, -46, -26, 92, 42); x.restore(); }
    }
    if (f.wipe > 0) { const len = W + 200, left = W + 50 - f.wipe * (W + len + 100), cols = pal.dark ? ['#4a5160', '#6d7585', '#8f97a6'] : ['#c3ccd8', '#dfe5ec', '#fbf8f0']; cols.forEach((c, n) => { const a = left + n * 24, b = left + len - n * 24; p.c(c); if (b > a) p.rect(Math.max(-2, a), 0, Math.max(0, Math.min(W + 2, b) - Math.max(-2, a)), H); for (let i = 0; i < 9; i++) for (const e of [a + S.hash(i * 3 + n) * 14, b - S.hash(i * 7 + n) * 14]) p.disc(Math.round(e), i * 23 - 4, Math.round(17 + S.hash(i * 5.7 + n) * 14)); }); }
  }

  /** Behind him, on the terrace, the night before he leaves. */
  private night(w: World) {
    const { p, pal, x } = this, c = w.cine!, d = c.dawn;
    terrace(p, pal, w.clock, d, wear('sweater', pal).backUp, c.shoot);
    const g = x.createLinearGradient(0, 0, 0, H); x.globalCompositeOperation = 'multiply';
    const tint = (a: string, b: string) => mix(a, b, Math.round(d * 20) / 20);
    g.addColorStop(0, tint('#6f7fc4', '#ffffff')); g.addColorStop(0.6, tint('#a58fc4', '#ffe6cc')); g.addColorStop(1, tint('#5c5f96', '#f2c9a4'));
    x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
    // the lights sit on top of the night: stars, the houses below, one shooting star
    const n = Math.max(0, 1 - d * 1.6); if (!n) return;
    for (let i = 0; i < 110; i++) { const sx = S.hash(i * 3.3) * W, sy = 14 + S.hash(i * 9.1) * 58, big = i % 13 === 0; x.globalAlpha = n * (S.hash(i + Math.floor(w.clock * 2)) > 0.15 ? 0.95 : 0.3); p.c(i % 5 ? '#fbf8f0' : '#fff0b8').px(sx, sy); if (big) { p.px(sx - 1, sy); p.px(sx + 1, sy); p.px(sx, sy - 1); p.px(sx, sy + 1); } }
    x.globalAlpha = n; p.c('#ecd96f'); for (let i = 0; i < 80; i++) { const sx = S.hash(i * 1.7) * W, sy = 108 + S.hash(i * 5.3) * 34; if ((sx > 108 && sx < 158) || (sx > 262 && sx < 310)) continue; p.rect(sx, sy, i % 3 ? 1 : 2, i % 3 ? 1 : 2); }
    if (c.shoot > 0 && c.shoot < 1) { const sx = 285 - c.shoot * 190, sy = 34 + c.shoot * 34; for (let i = 0; i < 34; i++) { x.globalAlpha = (1 - i / 34) * n; p.c('#fff0b8').rect(sx + i * 1.6, sy - i * 0.3, i < 6 ? 2 : 1, i < 6 ? 2 : 1); } }
    x.globalAlpha = 1;
  }

  render(w: World) {
    const { p, x } = this; this.clock = w.clock; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.imageSmoothingEnabled = false;
    x.save(); if (w.shake > 0) x.translate(Math.round((Math.random() - 0.5) * 6), Math.round((Math.random() - 0.5) * 5));
    if (w.mode === 'fly') this.flight(w);
    else if (w.cine?.view === 'terrace') this.night(w);
    else if (w.cine?.view === 'call' || (w.mode === 'end' && w.n === LEVELS.length - 1)) { if (w.cine) this.call(w); else p.c('#0d0c0a').rect(0, 0, W, H); }
    else {
      const far = Math.min(1, w.cam / Math.max(1, w.lv.end * T - W)), k = w.lv.look === 'night' ? (w.dawn ? 0.95 : far * 0.3) : far, cam = w.cam; w.cam = Math.round(cam);
      this.sky(w.lv, k, w.boss?.kind === 'outage' && !w.boss.dead ? 1 : 0); this.back(w, k); this.tiles(w); this.things(w); this.boss(w); this.shots(w); this.hero(w);
      for (const q of w.pops) { if (q.text) { const y = q.y - 14 - Math.min(1, q.t * 3) * 14; for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) bigText(p.c(INK), q.text, q.x - w.cam + i, y + j, 2, 'center'); bigText(p.c('#ecd96f'), q.text, q.x - w.cam, y, 2, 'center'); continue; } const s = this.icons[q.icon] ?? this.star, y = q.y - Math.min(1, q.t * 3) * 18; x.globalAlpha = q.t > 0.8 ? (1.1 - q.t) / 0.3 : 1; p.panel(q.x - w.cam - 10, y - 18, 21, 20, '#fbf8f0', INK); this.big(s, q.x - w.cam + 0.5, y - 2, 1.3); x.globalAlpha = 1; }
      for (const b of w.bits) p.c(b.col).rect(b.x - w.cam, b.y, 2, 2);
      if (w.lv.look === 'snow') { p.c('#ffffff'); for (let i = 0; i < 60; i++) { const sx = (S.hash(i) * 400 + Math.sin(w.clock + i) * 8 - w.cam * 0.5) % 340, y = (S.hash(i * 3) * 190 + w.clock * (18 + S.hash(i * 7) * 22)) % 190; p.rect(sx < -10 ? sx + 340 : sx, y - 5, i % 4 ? 1 : 2, i % 4 ? 1 : 2); } }
      w.cam = cam;
    }
    if (w.cine) { const h = Math.round(Math.min(1, w.cine.t * 3) * 12); p.c('#0d0c0a').rect(0, 0, W, h); p.rect(0, H - h, W, h); }
    if (w.mode === 'fly') for (const b of w.bits) p.c(b.col).rect(b.x, b.y, 2, 2);
    x.restore();
    if (w.iris < 1 && w.t > 0) { const back = w.cine?.view === 'terrace' || w.cine?.view === 'call', cx = w.mode === 'fly' ? 92 : w.cine?.view === 'call' ? 160 : back ? 133 : w.p.x - w.cam, cy = w.mode === 'fly' || back ? 80 : w.p.y - 12, r = w.iris * w.iris * 340; p.c('#0d0c0a'); for (let y = 0; y < H; y++) { const d = r * r - (y - cy) * (y - cy); if (d <= 0) p.h(0, W, y); else { const q = Math.sqrt(d); if (cx - q > 0) p.h(0, cx - q, y); if (cx + q < W) p.h(cx + q, W, y); } } }
  }
}
