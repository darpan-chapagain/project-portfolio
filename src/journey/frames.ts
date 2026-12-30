// The storyboard's pictures, drawn with the games' own pixel art. `npm run journey` turns each one into public/journey/<name>.webp.
import { bigText, DIPLOMA, G, H, iconSprites, makePerson, Pen, readPal, sprite, STAR, suitcase, W, type Pal, type Sprite } from '../game/art';
import * as S from '../game/scenery';
import { range } from '../game/shots';
import { wear } from '../sketch/wardrobe';

const INK = '#1c1915', CREAM = '#fbf8f0', YEL = '#ecd96f', RED = '#d9674d', BLUE = '#86a3c7', GRN = '#8fb487', GREY = '#b9b3a7';
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const q = rgb(b); return '#' + rgb(a).map((v, i) => Math.round(v + (q[i] - v) * k).toString(16).padStart(2, '0')).join(''); };

let p: Pen, x: CanvasRenderingContext2D, pal: Pal, icons: Record<string, Sprite>, star: Sprite, planeImg: Sprite;

function setup(canvas: HTMLCanvasElement) {
  x = canvas.getContext('2d')!; p = new Pen(x); x.imageSmoothingEnabled = false;
  pal = { ...readPal(), line: INK, fill: CREAM, bg: '#ece5d5', red: RED, blue: '#5f7fa8' };
  icons = iconSprites(pal); star = sprite(STAR, pal);
  planeImg = document.createElement('canvas'); planeImg.width = 66; planeImg.height = 30; S.plane(new Pen(planeImg.getContext('2d')!), pal, 2, 24, false, 0);
}

// ---- pieces ----
/** A sky in soft bands, like the game's. */
function sky(top: string, low: string, to = 180) {
  const n = 9, band = to / n;
  for (let y = 0; y < to; y++) { const f = Math.min(n - 0.01, y / band), i = Math.floor(f), m = f - i; p.c(mix(top, low, i / (n - 1))).h(0, W, y); if (i < n - 1 && m > 0.45) { p.c(mix(top, low, (i + 1) / (n - 1))); for (let q = (y * 3) % 4; q < W; q += m > 0.75 ? 2 : 4) p.px(q, y); } }
}
const put = (s: Sprite, cx: number, feet: number, k: number) => x.drawImage(s, Math.round(cx - (s.width * k) / 2), Math.round(feet - s.height * k), Math.round(s.width * k), Math.round(s.height * k));
type Pose = 'idle' | 'walkA' | 'walkB' | 'jump' | 'hug';
const him = (outfit: string, cx: number, feet: number, k = 3, dir: 'r' | 'l' = 'r', pose: Pose = 'idle') => put(wear(outfit, pal)[dir][pose], cx, feet, k);
const who = (key: string, cx: number, feet: number, k = 3, dir: 'r' | 'l' = 'l', pose: Pose = 'idle') => put(makePerson(key, pal)[dir][pose], cx, feet, k);
const icon = (n: string, cx: number, cy: number, k = 2) => { const s = icons[n]; x.drawImage(s, Math.round(cx - (s.width * k) / 2), Math.round(cy - (s.height * k) / 2), s.width * k, s.height * k); };
/** Draw something bigger. The point (ax, ground) stays put. */
const zoom = (k: number, ax: number, ground: number, fn: () => void) => { x.save(); x.translate(ax, ground); x.scale(k, k); x.translate(0, -G); fn(); x.restore(); };
const words = (s: string, cx: number, y: number, k = 2, col = INK) => bigText(p.c(col), s, cx, y, k, 'center');
const tick = (cx: number, cy: number, r: number) => { p.c(INK).disc(cx, cy, r + 1); p.c(GRN).disc(cx, cy, r); p.c(INK); for (let o = 0; o < Math.max(2, r / 3); o++) { p.line(cx - r * 0.45, cy + o, cx - r * 0.1, cy + r * 0.35 + o); p.line(cx - r * 0.1, cy + r * 0.35 + o, cx + r * 0.5, cy - r * 0.35 + o); } };
const arrow = (x0: number, x1: number, y: number, col = RED) => { p.c(INK).rect(x0 - 1, y - 3, x1 - x0 - 7, 8); p.tri(x1 - 10, y - 9, x1 + 1, y + 1, x1 - 10, y + 11, INK); p.c(col).rect(x0, y - 2, x1 - x0 - 8, 6); p.tri(x1 - 9, y - 6, x1 - 2, y + 1, x1 - 9, y + 8, col); };
const floor = (y: number, col: string, line = INK) => { p.c(col).rect(0, y, W, H - y); p.c(line).h(0, W, y); };
const desk = (x0: number, w: number, y: number, col = '#b9794a') => { p.panel(x0, y, w, 9, col, INK); p.panel(x0 + 6, y + 9, 7, 60, mix(col, INK, 0.25), INK); p.panel(x0 + w - 13, y + 9, 7, 60, mix(col, INK, 0.25), INK); };
const board = (X: number, Y: number, w: number, h: number) => { p.panel(X - 3, Y - 3, w + 6, h + 6, '#8a8174', INK); p.panel(X, Y, w, h, CREAM, INK); };
const note = (X: number, Y: number, col: string, w = 17, h = 13) => { p.panel(X, Y, w, h, col, INK); p.c(mix(col, INK, 0.45)).h(X + 3, X + w - 4, Y + 4); p.h(X + 3, X + w - 7, Y + 8); };
const bubble = (s: string[], cx: number, y: number, tail: number) => { const w = Math.max(...s.map((q) => q.length)) * 8 + 12, h = s.length * 13 + 9, X = Math.round(cx - w / 2); p.panel(X, y, w, h, CREAM, INK); p.tri(tail - 4, y + h - 1, tail + 5, y + h - 1, tail, y + h + 8, CREAM); p.c(INK).line(tail - 4, y + h - 1, tail, y + h + 8); p.line(tail + 5, y + h - 1, tail, y + h + 8); s.forEach((q, i) => words(q, cx, y + 6 + i * 13)); };
const wall = (col: string, low: string, base: number, fl: string) => { p.c(col).rect(0, 0, W, base); p.c(low).rect(0, base - 7, W, 7); p.c(INK).h(0, W, base - 7); floor(base, fl); };
const towers = (base: number, tint: string, seed: number, h0 = 30, h1 = 60) => { for (let i = 0; i < 9; i++) { const h = h0 + S.hash(i * 3.1 + seed) * h1, X = i * 38 - 6; p.c(tint).rect(X, base - h, 32, h); p.c(mix(tint, '#ffffff', 0.45)); for (let r = 6; r < h - 6; r += 8) for (let c = 4; c < 27; c += 7) if (S.hash(i * 7 + r * 3 + c) > 0.4) p.rect(X + c, base - h + r, 3, 4); } };
const roofs = (base: number, night = false) => { for (let i = 0; i < 9; i++) { const h = 20 + S.hash(i * 5.7) * 26, X = i * 38 - 8, c = night ? '#3b3a60' : '#d3bfa6'; p.c(c).rect(X, base - h, 32, h); p.c(night ? '#54476b' : '#b98f7f').rect(X - 2, base - h - 2, 36, 3); p.c(night ? YEL : '#a9b3b0'); if (S.hash(i * 2.2) > 0.25) p.rect(X + 6, base - h + 7, 5, 6); if (S.hash(i * 4.4) > 0.4) p.rect(X + 19, base - h + 7, 5, 6); } };
const hills = (base: number, h: number) => { range(p, pal, base, h, 3.1, 0, { snow: true, line: '#a9b8b8', rock: '#b9c6c4', fill: '#dbe3df' }); p.c('#dbe3df').rect(0, base, W, 30); };
const pine = (X: number, y: number, h: number, col = '#7fa389') => { for (let j = 0; j < 3; j++) p.tri(X, y - h + j * h * 0.24, X - 9 - j * 3, y - h * 0.5 + j * h * 0.25, X + 9 + j * 3, y - h * 0.5 + j * h * 0.25, col); p.c('#ffffff').rect(X - 1, y - h, 3, 3); };
const flags = (x0: number, y0: number, x1: number, y1: number, sag: number) => { const cs = ['#5f7fa8', CREAM, RED, GRN, YEL], n = Math.floor(Math.abs(x1 - x0) / 11); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, X = x0 + (x1 - x0) * u, Y = y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * sag; p.c(INK).line(X - 5, Y, X + 5, Y); p.panel(X - 3, Y, 8, 9, cs[i % 5], INK); } };
/** A computer screen. The picture inside is drawn by `fn` from its top left corner. */
const screen = (X: number, Y: number, w: number, h: number, bg: string, fn: () => void) => { p.c(INK).rect(X - 4, Y - 4, w + 8, h + 8); p.c('#4d483f').rect(X - 3, Y - 3, w + 6, h + 6); p.c(bg).rect(X, Y, w, h); x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip(); x.translate(X, Y); fn(); x.restore(); p.c(INK).rect(X + w / 2 - 6, Y + h + 4, 12, 8); p.rect(X + w / 2 - 14, Y + h + 11, 28, 3); };
const cylinder = (cx: number, y: number, col: string, r = 34) => { for (let i = 2; i >= 0; i--) { const Y = y + i * 20; p.panel(cx - r, Y, r * 2, 20, col, INK); p.c(mix(col, INK, 0.2)).rect(cx + r - 9, Y + 1, 8, 18); p.c(CREAM).rect(cx - r + 7, Y + 8, 12, 3); p.c(YEL).rect(cx + r - 17, Y + 8, 4, 4); } p.panel(cx - r + 3, y - 6, r * 2 - 6, 7, mix(col, '#ffffff', 0.35), INK); };
const paperSheet = (X: number, Y: number) => { p.panel(X, Y, 13, 16, CREAM, INK); p.c(GREY).h(X + 3, X + 9, Y + 4); p.h(X + 3, X + 9, Y + 7); p.h(X + 3, X + 7, Y + 10); };

// ---- the frames, in story order ----
export const FRAMES: Record<string, () => void> = {
  college() {
    sky('#9fcbe0', '#f5e6c0', 150); p.c('#f7d774').disc(278, 34, 13); hills(112, 48); roofs(150);
    floor(152, '#cf9f6f'); p.c('#b98a5c'); for (let i = 0; i < 26; i++) p.rect(S.hash(i) * W, 158 + S.hash(i * 3) * 20, 5, 1);
    flags(0, 16, 126, 44, 12); flags(210, 44, 330, 8, 12);
    zoom(2, 168, 153, () => S.building(p, pal, 'college', -56, 'ISLINGTON', undefined, 0.4, 0));
    who('student', 40, 164, 2.6, 'r'); who('friend', 288, 164, 2.6, 'l'); him('home', 92, 170, 3, 'r', 'walkA');
  },
  desk() {
    p.c('#35365e').rect(0, 0, W, H); p.c('#2b2b4e').rect(0, 126, W, 54); p.c(INK).h(0, W, 126);
    p.panel(14, 16, 74, 62, '#1d2040', INK); p.c('#fff0b8').disc(66, 34, 8); p.c(CREAM); for (let i = 0; i < 14; i++) p.px(18 + S.hash(i) * 66, 20 + S.hash(i * 7) * 30);
    x.save(); x.beginPath(); x.rect(15, 17, 72, 60); x.clip(); x.translate(-30, -72); roofs(150, true); x.restore(); p.c(INK).v(51, 16, 77); p.h(14, 87, 47); p.box(14, 16, 74, 62);
    x.globalAlpha = 0.18; p.c('#fff0b8').disc(200, 74, 84); x.globalAlpha = 1;
    screen(112, 30, 80, 54, CREAM, () => { p.c('#5f7fa8').rect(0, 0, 80, 9); words('CLASS', 40, 16); p.c(GREY); for (let i = 0; i < 4; i++) p.h(10, 38 + ((i * 17) % 30), 33 + i * 5); });
    screen(212, 30, 80, 54, '#26303c', () => { p.c(YEL).rect(0, 0, 80, 9); words('WORK', 40, 16, 2, CREAM); [GRN, YEL, BLUE, RED].forEach((c, i) => p.c(c).h(10 + (i % 2) * 6, 40 + ((i * 13) % 26), 33 + i * 5)); });
    desk(96, 214, 98); p.panel(108, 88, 9, 10, RED, INK); put(wear('home', pal).back, 204, 190, 3.9);
    p.panel(18, 100, 54, 7, '#b9794a', INK); [RED, BLUE, GRN, YEL].forEach((c, i) => p.panel(22 + i * 9, 80 + (i % 2) * 3, 9, 20 - (i % 2) * 3, c, INK));
  },
  degree() {
    sky('#7a74ab', '#eeb08a', 150); p.c('#fff0b8').disc(160, 78, 44); p.c('#f7d774').disc(160, 78, 37); hills(122, 30);
    floor(146, '#c0674a'); for (let i = 0; i < W; i += 14) p.v(i, 147, 153); p.h(0, W, 154);
    flags(0, 20, 330, 20, 22);
    him('gown', 160, 158, 4.4, 'r'); const d = sprite(DIPLOMA, pal); put(d, 212, 112, 2.6);
    who('student', 52, 160, 2.8, 'r', 'jump'); who('friend', 268, 160, 2.8, 'l', 'jump');
    const cs = [YEL, RED, BLUE, GRN, CREAM]; for (let i = 0; i < 46; i++) p.c(cs[i % 5]).rect(S.hash(i * 2.3) * W, 34 + S.hash(i * 5.9) * 96, 3, 2 + (i % 2));
  },
  support() {
    wall('#bfe0d9', '#93bdb6', 132, '#c9a27a');
    board(188, 14, 118, 62); words('REPLY TIME', 247, 21); words('12 H', 216, 41, 2, '#a39c8e'); p.c(RED).rect(198, 45, 37, 2); words('45 MIN', 262, 53, 2, INK);
    bubble(['MY STOCK', 'IS WRONG!'], 60, 14, 46); bubble(['THANK', 'YOU!'], 142, 30, 128);
    who('seller', 40, 150, 3, 'r'); him('support', 146, 138, 3.4, 'r');
    desk(92, 130, 112, '#b9794a'); p.panel(168, 86, 40, 26, '#4d483f', INK); p.c('#8fd3c4').rect(171, 89, 34, 20); p.c(INK).rect(176, 94, 18, 2); p.rect(176, 99, 24, 2); p.panel(112, 102, 9, 10, RED, INK);
    who('dev', 268, 158, 2.7, 'l'); 
  },
  rating() {
    wall('#f4dfae', '#d8bb7c', 134, '#b98a5c');
    board(24, 14, 158, 70); words('ASKED', 50, 20); words('DOING', 103, 20); words('LIVE', 156, 20); p.c(GREY).v(76, 18, 80); p.v(129, 18, 80);
    note(30, 38, YEL); note(52, 40, BLUE); note(34, 58, GRN); note(86, 38, RED); note(104, 57, YEL); note(136, 37, GRN); note(157, 39, YEL); note(137, 58, BLUE); note(158, 60, RED);
    p.panel(200, 14, 106, 70, '#4d483f', INK); words('APP RATING', 253, 21, 2, CREAM); words('4.8', 253, 37, 5, YEL); for (let i = 0; i < 5; i++) put(star, 217 + i * 18, 82, 1.35);
    him('support', 92, 162, 3.2, 'l'); who('dev', 150, 160, 2.8, 'l'); who('qa', 212, 162, 2.8, 'l'); who('seller', 270, 162, 2.9, 'l', 'jump');
  },
  outage() {
    sky('#465067', '#8a93a3', 150); 
    const puff = (X: number, Y: number, k: number, c: string) => { const b = [[-26, 5, 15], [26, 5, 15], [-9, -7, 20], [13, -4, 18], [0, 7, 17]]; for (const [a, d, r] of b) p.c(INK).disc(X + a * k, Y + d * k, Math.round(r * k) + 1); for (const [a, d, r] of b) p.c(c).disc(X + a * k, Y + d * k, Math.round(r * k)); };
    const bolt = (X: number, Y: number) => { for (const [o, c] of [[2, INK], [0, YEL]] as const) { p.tri(X - 7 - o, Y + 18 + o / 2, X + 5 + o, Y - o, X + 2 + o, Y + 20, c); p.tri(X - 3 - o, Y + 14, X + 9 + o, Y + 14, X - 6, Y + 40 + o, c); } };
    floor(146, '#6b6559'); for (let i = 0; i < 3; i++) { const X = 214 + i * 34; p.panel(X, 76, 28, 72, '#3a3d48', INK); for (let r = 0; r < 6; r++) { p.panel(X + 3, 80 + r * 11, 22, 8, '#565b69', INK); p.c(i === 1 && r > 3 ? GRN : RED).rect(X + 19, 83 + r * 11, 3, 3); } }
    bolt(230, 48); bolt(284, 46); puff(250, 34, 1.15, '#6b7488'); puff(150, 22, 0.7, '#7d8699');
    x.globalAlpha = 0.25; p.c('#8fd3c4').disc(124, 122, 34); x.globalAlpha = 1;
    him('pyjamas', 104, 164, 3.5, 'r'); who('dev', 172, 160, 2.8, 'r'); p.panel(124, 126, 32, 20, '#4d483f', INK); p.c('#8fd3c4').rect(127, 129, 26, 14); p.c(INK).rect(130, 133, 14, 2); p.rect(130, 137, 18, 2); p.panel(120, 146, 40, 4, GREY, INK);
    p.panel(16, 34, 58, 64, CREAM, INK); p.panel(16, 34, 58, 15, RED, INK); words('DAY', 45, 37, 2, CREAM); words('14', 45, 58, 5); p.c(INK).rect(28, 29, 3, 9); p.rect(58, 29, 3, 9);
  },
  banks() {
    sky('#f2d594', '#fbf0d6', 150); towers(148, '#e3cd99', 3); floor(148, '#d1a743');
    p.panel(140, 12, 168, 122, CREAM, INK); p.panel(140, 12, 168, 17, '#4d483f', INK); words('16 BANKS LIVE', 224, 16, 2, YEL);
    for (let i = 0; i < 16; i++) { const X = 161 + (i % 4) * 42, Y = 44 + Math.floor(i / 4) * 24; icon('bank', X, Y, 1.4); p.c(INK).disc(X + 13, Y + 5, 5); p.c(GRN).disc(X + 13, Y + 5, 4); p.c(INK).line(X + 11, Y + 5, X + 13, Y + 7); p.line(X + 13, Y + 7, X + 16, Y + 3); }
    p.panel(190, 134, 6, 24, GREY, INK); p.panel(252, 134, 6, 24, GREY, INK);
    him('office', 98, 164, 3.6, 'r'); who('manager', 38, 164, 3.1, 'r');
  },
  migration() {
    wall('#e9d9b4', '#cdb787', 138, '#a98a5c');
    cylinder(58, 62, GREY); cylinder(262, 62, GRN); words('OLD', 58, 38); words('NEW', 262, 38);
    for (let i = 0; i < 7; i++) { const u = (i + 0.5) / 7; paperSheet(94 + u * 122, 66 - Math.sin(u * Math.PI) * 26); }
    words('100,000+', 160, 12, 3, RED); tick(296, 66, 11);
    him('office', 134, 166, 3.2, 'r'); who('dev', 188, 166, 3, 'l'); 
  },
  scrum() {
    wall('#cfdcea', '#a3b5c9', 134, '#b7a88e');
    board(66, 12, 188, 74); words('ONE BACKLOG', 160, 18); const cs = [YEL, RED, BLUE, GRN]; for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) if (S.hash(r * 9 + c * 2.3) > 0.12) note(72 + c * 22, 34 + r * 16, cs[Math.floor(S.hash(r * 5 + c) * 4)], 18, 12);
    him('office', 160, 164, 3.4, 'l'); who('exec', 34, 164, 3, 'r'); who('qa', 90, 166, 2.9, 'r'); who('dev', 226, 166, 2.9, 'l'); who('manager', 284, 164, 3, 'l');
  },
  account() {
    p.c('#cfd2cf').rect(0, 0, 158, H); p.c('#b9cbe6').rect(158, 0, 162, H); p.c('#9c9789').rect(0, 140, 158, 40); p.c('#8fa9c9').rect(158, 140, 162, 40); p.c(INK).h(0, W, 140);
    words('BEFORE', 79, 10, 2, '#5b5549'); words('3 DAYS', 79, 26, 4, RED);
    p.panel(6, 98, 38, 44, '#a39c8e', INK); p.panel(3, 94, 44, 6, '#c4beb2', INK); who('banker', 25, 96 + 22, 2.2, 'r'); p.panel(6, 100, 38, 42, '#a39c8e', INK); icon('bank', 25, 120, 1.6);
    who('friend', 68, 156, 2.4, 'l'); who('qa', 100, 158, 2.4, 'l'); who('junior', 132, 156, 2.4, 'l');
    p.c(INK).rect(157, 0, 4, H);
    words('AFTER', 240, 10, 2, '#33455e'); words('UNDER 1 HOUR', 240, 27, 3, INK);
    p.c(INK).rect(188, 50, 58, 112); p.c('#4d483f').rect(190, 52, 54, 108); p.c(CREAM).rect(194, 59, 46, 90); icon('idcheck', 217, 76, 2); tick(217, 110, 14); p.c(GREY).rect(201, 131, 32, 3); p.rect(206, 138, 22, 3); p.c(CREAM).rect(212, 153, 10, 3);
    him('blazer', 284, 166, 3.5, 'l');
  },
  payroll() {
    wall('#d8d3c6', '#b3ac9b', 138, '#8d8474');
    p.panel(18, 14, 150, 104, CREAM, INK); p.panel(18, 14, 150, 17, '#4d483f', INK); words('PAYROLL RUN', 93, 18, 2, CREAM);
    for (let i = 0; i < 5; i++) { const Y = 38 + i * 16; p.c([BLUE, RED, GRN, YEL, GREY][i]).disc(30, Y + 4, 5); p.c(GREY).rect(42, Y + 1, 44 + ((i * 13) % 24), 3); p.rect(42, Y + 6, 30, 2); tick(152, Y + 4, 6); }
    words('10,000+', 242, 16, 4, INK); words('PEOPLE A MONTH', 242, 42, 2, '#5b5549');
    for (let i = 0; i < 4; i++) paperSheet(184 + i * 32, 66 + (i % 2) * 7);
    him('blazer', 104, 168, 3.2, 'r'); who('dev', 184, 164, 2.6, 'l'); who('seller', 218, 166, 2.6, 'l'); who('qa', 252, 164, 2.6, 'l'); who('junior', 288, 166, 2.6, 'l');
  },
  mentor() {
    wall('#d9e4d2', '#adc1a4', 136, '#b39a78');
    board(26, 14, 150, 78); words('USER STORIES', 101, 20); p.c(INK).box(36, 40, 28, 18); arrow(68, 86, 48); p.c(INK).box(88, 40, 28, 18); arrow(120, 138, 48); p.c(INK).box(140, 40, 28, 18); p.c(YEL).rect(38, 42, 24, 14); p.c(BLUE).rect(90, 42, 24, 14); p.c(GRN).rect(142, 42, 24, 14); p.c(GREY); for (let i = 0; i < 3; i++) p.h(38, 90 + i * 20, 68 + i * 7);
    him('blazer', 96, 166, 3.7, 'r'); who('intern', 188, 164, 3, 'l'); who('intern2', 236, 166, 3, 'l'); who('junior', 286, 164, 3, 'l');
    bubble(['WHO IS IT FOR?'], 240, 62, 192);
  },
  leaving() {
    sky('#6fa9d6', '#fbe3bd', 180); p.c('#fff0b8').disc(268, 46, 20); p.c('#f7d774').disc(268, 46, 15);
    range(p, pal, 150, 78, 7.7, 40, { snow: true, line: '#9fb6c9', rock: '#b4c6d4', fill: '#d5e2ea' });
    range(p, pal, 184, 74, 3.1, 0, { snow: true, line: '#4f6275', rock: '#7d92a6', fill: '#a9bccb' });
    const cl = (X: number, Y: number, k: number) => { p.c('#ffffff'); for (const [a, d, r] of [[-22, 4, 9], [-8, -3, 13], [9, -1, 12], [23, 4, 8]]) p.disc(X + a * k, Y + d * k, Math.round(r * k)); p.rect(X - 26 * k, Y + 5 * k, 54 * k, 8 * k); };
    cl(52, 36, 0.8); cl(30, 160, 1.4); cl(292, 158, 1.5); cl(168, 172, 1.2);
    x.drawImage(planeImg, 74, 28, 182, 83);
  },
  arriving() {
    sky('#8cc3e3', '#fdebc8', 150); p.c('#f7d774').disc(46, 40, 13);
    p.c('#b9cfa0').disc(60, 236, 112); p.disc(262, 240, 118); for (let i = 0; i < 12; i++) { const X = 8 + i * 28; p.c('#7fa36f').disc(X, 134 - S.hash(i) * 6, 8); p.c('#8a6a4a').rect(X - 1, 138, 3, 10); }
    zoom(1, 0, 149, () => S.building(p, pal, 'airport', 176, 'OHIO', undefined, 0.6, 0));
    floor(148, '#8b8d90'); p.c(CREAM); for (let i = 0; i < 8; i++) p.rect(8 + i * 42, 164, 24, 4);
    x.drawImage(planeImg, 34, 22, 145, 66); him('jacket', 128, 172, 3.2, 'r', 'walkA'); put(suitcase(pal), 92, 172, 2.6);
  },
  campus() {
    sky('#b7d5e8', '#f3f6f6', 150); p.c('#ffffff').disc(60, 190, 78); p.disc(280, 196, 84); for (let i = 0; i < 10; i++) pine(6 + i * 35, 146, 40 + S.hash(i * 3) * 26);
    floor(148, '#ffffff'); p.c('#d5e0e8'); for (let i = 0; i < 20; i++) p.rect(S.hash(i) * W, 154 + S.hash(i * 3) * 24, 8, 1);
    zoom(1.5, 164, 149, () => S.building(p, pal, 'university', -66, 'WRIGHT STATE', undefined, 5, 0));
    who('prof', 226, 168, 3, 'l'); who('friend', 48, 166, 3, 'r'); him('raider', 98, 170, 3.5, 'r');
    p.c('#ffffff'); for (let i = 0; i < 60; i++) p.rect(S.hash(i * 7.7) * W, S.hash(i * 1.9) * 150, 2, 2);
  },
  offline() {
    sky('#3a3f6b', '#8a6f96', 180); p.c(CREAM); for (let i = 0; i < 40; i++) p.px(S.hash(i * 3) * W, S.hash(i * 8) * 90); floor(150, '#5d4a63');
    p.c(INK).rect(112, 8, 96, 164); p.c('#4d483f').rect(114, 10, 92, 160); p.c(CREAM).rect(119, 18, 82, 142); p.c(INK).rect(148, 12, 24, 3);
    words('FITTRACKER', 160, 24, 2); p.panel(125, 40, 70, 15, YEL, INK); words('2 EGGS', 160, 43); p.panel(125, 62, 70, 15, '#d9e4d2', INK); words('LOGGED', 152, 65); tick(187, 69, 6); icon('chip', 160, 108, 3); words('ON THE PHONE', 160, 133, 1); p.c(GREY).rect(134, 146, 52, 5);
    // a cloud, crossed out: nothing is sent anywhere
    for (const [a, r] of [[-15, 10], [0, 15], [15, 10]]) p.c(INK).disc(262 + a, 52, r + 1); for (const [a, r] of [[-15, 10], [0, 15], [15, 10]]) p.c(CREAM).disc(262 + a, 52, r); for (let o = -2; o < 3; o++) p.c(RED).line(238 + o, 74, 286 + o, 30); words('OFFLINE', 262, 82, 2, CREAM);
    him('raider', 58, 168, 4, 'r');
  },
  lab() {
    p.c('#2f3a4a').rect(0, 0, W, H); p.c('#263040').rect(0, 130, W, 50); p.c(INK).h(0, W, 130);
    screen(12, 20, 92, 60, '#7a4a3a', () => { sky('#6b3f52', '#e08a5a', 60); p.tri(0, 46, 30, 16, 60, 46, '#4a2f4c'); p.tri(40, 46, 74, 10, 110, 46, '#3a2440'); p.c('#ffffff').rect(72, 11, 5, 4); p.c(INK).rect(0, 46, 92, 14); him('raider', 26, 47, 1.2, 'r', 'jump'); p.c(RED).disc(68, 38, 7); p.c(CREAM).rect(64, 35, 3, 3); p.rect(70, 35, 3, 3); });
    screen(114, 20, 92, 60, '#dfe8ee', () => { const J: [number, number][] = [[46, 9], [46, 20], [46, 36], [32, 26], [22, 14], [60, 26], [70, 14], [36, 46], [32, 58], [56, 46], [60, 58]], B = [[1, 2], [1, 3], [3, 4], [1, 5], [5, 6], [2, 7], [7, 8], [2, 9], [9, 10]]; for (const [a, b] of B) for (let o = 0; o < 2; o++) p.c('#5f8a5a').line(J[a][0] + o, J[a][1], J[b][0] + o, J[b][1]); p.c(INK).disc(46, 9, 6); p.c(YEL).disc(46, 9, 5); J.slice(1).forEach(([a, b]) => p.c(RED).disc(a, b, 2)); });
    screen(216, 20, 92, 60, '#1f2b2b', () => { const N = Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * Math.PI * 2, r = 0.55 + S.hash(i * 4.1) * 0.45; return [46 + Math.cos(a) * 38 * r, 30 + Math.sin(a) * 24 * r]; }); N.forEach((n, i) => { const m = N[(i + 1) % 11]; p.c(YEL).line(n[0], n[1], m[0], m[1]); }); N.forEach(([a, b]) => p.c('#8fd3c4').disc(a, b, 2)); });
    words('A GAME', 58, 4, 2, CREAM); words('POSE TRACKING', 160, 4, 1, CREAM); words('ROUTES', 262, 4, 2, CREAM);
    desk(4, 312, 96); put(wear('raider', pal).back, 160, 190, 3.8);
  },
};

/** One frame as a lossless picture, four screen pixels to each drawn one so it scales cleanly. */
export function draw(name: string) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; setup(c); FRAMES[name]();
  const big = document.createElement('canvas'); big.width = W * 4; big.height = H * 4; const q = big.getContext('2d')!; q.imageSmoothingEnabled = false; q.drawImage(c, 0, 0, W * 4, H * 4);
  return big.toDataURL('image/webp', 1);
}
