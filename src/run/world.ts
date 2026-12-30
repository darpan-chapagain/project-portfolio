// The rules: running, jumping, blocks, enemies, bosses, the flight. No drawing and no page code here,
// so the checks can play a whole level in a blink.
import { LEVELS, ROWS, T, type Boss, type Ent, type Level } from './levels';

export const VW = 320, FLOOR = 9 * T;
const RUN = 122, UP = 580, DOWN = 980, JUMP = 268, FALL = 330;
export type Keys = { left: boolean; right: boolean; up: boolean; down: boolean; jump: boolean; hit: boolean; sprint: boolean };
export const noKeys = (): Keys => ({ left: false, right: false, up: false, down: false, jump: false, hit: false, sprint: false });
export type Shot = { k: 'plane' | 'wave' | 'file' | 'bolt'; x: number; y: number; vx: number; vy: number; t: number };
export type BossState = { kind: Boss; x: number; y: number; w: number; h: number; vx: number; vy: number; hp: number; safe: number; st: string; t: number; n: number; dead: number; intro: number; chip: number; trail: { x: number }[] };
type Talk = { who: string; line: string; x: number; y: number; me: boolean; left: number; fix?: boolean };
/** A cutscene: `view` says what fills the frame; the rest is the house and who's in it. */
export type Cine = { kind: 'home' | 'bye' | 'call'; t: number; view: 'level' | 'terrace' | 'call'; x0: number; door: number; lit: number[]; open: boolean; hidden: boolean; dawn: number; shoot: number; cam: number; cheer: boolean };
/** One stomp takes a whole life off a boss. A paper plane takes a quarter. */
export const LIFE = 4;
export const lives = (b: { hp: number }) => Math.ceil(b.hp / LIFE);
const BEATS = { home: [2.6, 5, 6.8, 8.6, 11.6, 13.9, 17.8], bye: [4.1], call: [2.2, 4, 5.8, 7.6, 10] };

export class World {
  n = 0; lv!: Level; ents: Ent[] = []; grid!: Uint8Array;
  mode: 'run' | 'pole' | 'next' | 'scene' | 'fly' | 'end' = 'run';
  t = 0; clock = 0; cam = 0; shake = 0; freeze = 0;
  p = { x: 0, y: 0, vx: 0, vy: 0, on: false, face: 1, coy: 0, buf: 0, inv: 0, step: 0, squash: 0, hug: 0, momo: 0, combo: 0 };
  safe = { x: 0, y: 0 }; ride: Extract<Ent, { k: 'lift' }> | null = null; held = false; cool = 0;
  stars = 0; skills: string[] = []; banks = 0; outfit = ''; spin = 0;
  shots: Shot[] = []; bumps: { c: number; r: number; t: number }[] = []; bits: { x: number; y: number; vx: number; vy: number; life: number; col: string }[] = [];
  pops: { x: number; y: number; icon: string; t: number; text?: string }[] = [];
  cine: Cine | null = null; dawn = 0; slow = 0; time = 0; thrower = false; cards: number[] = [];
  boss: BossState | null = null; bossOn = false; talk: Talk | null = null; toast = ''; toastT = 0; banner = ''; bannerSub = ''; tag = '';
  fly = { y: 80, vy: 0, k: 0, part: 0, wipe: 0, stars: [] as { x: number; y: number; on: boolean }[], storms: [] as { x: number; y: number }[], inv: 0 };
  hurts = 0; falls = 0; iris = 1; poleY = 0;

  constructor() { this.load(0); }

  load(n: number) {
    this.n = n; this.lv = LEVELS[n](); this.ents = this.lv.ents; this.grid = this.lv.grid; this.mode = 'run'; this.t = 0; this.cam = 0;
    Object.assign(this.p, { x: 28, y: FLOOR, vx: 0, vy: 0, on: true, face: 1, inv: 0, hug: 0, momo: 0, combo: 0 }); this.cine = null; this.dawn = 0; this.slow = 0;
    this.safe = { x: 28, y: FLOOR }; this.ride = null; this.shots = []; this.bumps = []; this.bits = []; this.pops = []; this.boss = null; this.bossOn = false;
    this.talk = null; this.tag = n === 1 ? 'App rating 4.5' : n === 2 ? '0 of 16 banks live' : ''; this.banks = 0; this.banner = ''; this.outfit = this.lv.outfit; this.spin = 0.5; this.iris = 0; this.freeze = 0;
  }

  cell(c: number, r: number) { return c < 0 || c >= this.lv.cols ? 1 : r < 0 || r >= ROWS ? 0 : this.grid[r * this.lv.cols + c]; }
  solid(v: number) { return v !== 0 && v !== 2; }
  burst(x: number, y: number, col: string, n: number, v = 80) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = v * (0.3 + Math.random()); this.bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 40, life: 0.35 + Math.random() * 0.45, col }); } }
  say(who: string, line: string, x: number, y: number, me = false) { this.talk = { who, line, x, y, me, left: 1.7 + line.length * 0.045 }; }
  note(s: string) { this.toast = s; this.toastT = 2.4; }
  dressUp(o: string) { if (o !== this.outfit) { this.outfit = o; this.spin = 0.55; this.burst(this.p.x, this.p.y - 12, '#ecd96f', 26, 110); } }
  learn(name: string, icon: string, x: number, y: number) { if (!this.skills.includes(name)) this.skills.push(name); this.pops.push({ x, y, icon, t: 0 }); this.note(name); }

  hurt(dir: number) {
    const p = this.p; if (p.inv > 0 || p.momo > 0 || this.mode !== 'run') return;
    p.inv = 1.5; p.vx = dir * 130; p.vy = -170; p.on = false; this.shake = 0.2; this.hurts++;
    const lost = Math.min(3, this.stars); this.stars -= lost; this.burst(p.x, p.y - 12, lost ? '#ecd96f' : '#d9795f', 6 + lost * 3, 110);
  }

  step(dt: number, k: Keys) {
    // a beat of stillness on a hit, and slow motion when a boss goes down
    if (this.freeze > 0) { this.freeze -= dt; return; }
    if (this.slow > 0) { this.slow -= dt; dt *= 0.3; }
    if (this.mode === 'run' || this.mode === 'fly') this.time += dt;
    this.clock += dt; this.t += dt; this.shake = Math.max(0, this.shake - dt); this.toastT = Math.max(0, this.toastT - dt); this.spin = Math.max(0, this.spin - dt);
    if (this.talk && (this.talk.left -= dt) <= 0) this.talk = null;
    this.bits = this.bits.filter((b) => (b.life -= dt) > 0); for (const b of this.bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 320 * dt; }
    this.pops = this.pops.filter((q) => (q.t += dt) < 1.1);
    this.bumps = this.bumps.filter((b) => (b.t += dt) < 0.18);
    if (this.mode !== 'next') this.iris = Math.min(1, this.iris + dt * 2.2);
    if (this.mode === 'run') this.run(dt, k);
    else if (this.mode === 'pole') this.pole(dt);
    else if (this.mode === 'fly') this.flight(dt, k);
    else if (this.mode === 'scene') this.play(dt, k);
    else if (this.mode === 'next') { this.iris = Math.max(0, this.iris - dt * 2.2); if (this.iris <= 0) this.load(this.n + 1); }
    if (this.mode === 'run' || this.mode === 'pole' || this.mode === 'scene') {
      const max = this.lv.cols * T - VW, lock = this.bossOn && this.boss ? this.lv.boss!.at * T : -1;
      const want = this.mode === 'scene' && this.cine ? Math.max(0, Math.min(max, this.cine.cam)) : lock >= 0 ? lock : Math.max(0, Math.min(max, this.p.x - 130 + this.p.face * 16));
      this.cam += (want - this.cam) * Math.min(1, dt * 7);
    }
  }

  private run(dt: number, k: Keys) {
    const p = this.p, lv = this.lv;
    p.inv = Math.max(0, p.inv - dt); p.momo = Math.max(0, p.momo - dt); if (p.on) p.combo = 0; const fast = k.sprint && (k.left || k.right), top = RUN * (fast ? 1.42 : p.momo > 0 ? 1.22 : 1);
    if (fast && p.on && Math.abs(p.vx) > RUN * 1.1 && Math.random() < dt * 26) this.bits.push({ x: p.x - p.face * 6, y: p.y - 2, vx: -p.face * 30, vy: -30, life: 0.3, col: '#fbf8f0' }); this.cool = Math.max(0, this.cool - dt);
    // lifts move first, and carry whoever stands on them
    for (const e of this.ents) if (e.k === 'lift') {
      const s = 0.5 - 0.5 * Math.cos((this.t / e.per) * Math.PI * 2); e.px = e.x; e.py = e.y; e.x = e.x0 + e.dx * s; e.y = e.y0 + e.dy * s;
      if (this.ride === e) { p.x += e.x - e.px; p.y = e.y; }
    }
    if (p.hug > 0) { p.hug -= dt; p.vx = 0; this.touch(dt); return; }
    // running
    const dir = (k.right ? 1 : 0) - (k.left ? 1 : 0), slip = lv.ice && p.on ? 0.42 : 1;
    if (dir) { p.face = dir; const acc = (dir * p.vx < 0 ? 1100 : 640) * slip; const was = Math.abs(p.vx); p.vx += dir * acc * dt; if (Math.abs(p.vx) > top) p.vx = Math.sign(p.vx) * Math.max(top, was - 500 * dt); }
    else { const f = (p.on ? 820 : 300) * slip * dt; p.vx = Math.abs(p.vx) <= f ? 0 : p.vx - Math.sign(p.vx) * f; }
    // jumping: a little forgiving at ledges, higher while held
    p.coy = p.on ? 0.09 : p.coy - dt; p.buf = k.jump && !this.held ? 0.13 : p.buf - dt; this.held = k.jump;
    if (p.buf > 0 && p.coy > 0) { p.vy = -JUMP; p.on = false; p.coy = p.buf = 0; this.ride = null; p.squash = -0.12; }
    if (!p.on) p.vy = Math.min(FALL, p.vy + (p.vy < 0 && k.jump ? UP : DOWN) * dt);
    if (k.hit && this.cool <= 0) { this.cool = 0.4; this.shots.push({ k: 'plane', x: p.x + p.face * 8, y: p.y - 13, vx: p.face * 210, vy: 0, t: 0 }); }
    let belt = 0; if (p.on && !this.ride) { const v = this.cell(Math.floor(p.x / T), Math.round(p.y / T)); belt = v === 8 ? 46 : v === 9 ? -46 : 0; }
    this.moveX((p.vx + belt) * dt); this.moveY(p.vy * dt);
    p.step += Math.abs(p.vx) * dt; p.squash += (0 - p.squash) * Math.min(1, dt * 9);
    // the last safe place to stand
    if (p.on && !this.ride && p.inv <= 0) { const c = Math.floor(p.x / T), r = Math.round(p.y / T); if ([c - 1, c, c + 1].every((q) => [1, 8, 9, 10].includes(this.cell(q, r)))) this.safe = { x: p.x, y: p.y }; }
    if (p.y > 215) { this.falls++; this.stars = Math.max(0, this.stars - 3); Object.assign(p, { x: this.safe.x, y: this.safe.y - 30, vx: 0, vy: 0, inv: 1.2, on: false }); this.burst(p.x, p.y, '#fbf8f0', 14); }
    if (this.bossOn && this.boss) { const a = lv.boss!.at * T; p.x = Math.max(a + 7, Math.min(a + VW - 7, p.x)); }
    this.touch(dt); this.fight(dt); this.flying(dt);
    if (p.x > lv.end * T - 4) {
      if (lv.plane) this.roll('bye');
      else { this.mode = 'pole'; this.t = 0; p.x = lv.end * T - 4; this.poleY = Math.max(44, Math.min(FLOOR, p.y)); const s = Math.round(((FLOOR - this.poleY) / 100) * 10); this.stars += s; this.note(s > 7 ? `Top of the flags! +${s} stars` : s ? `+${s} stars. Jump higher next time!` : 'Jump for the top next time!'); }
    }
  }

  private moveX(d: number) {
    const p = this.p; p.x += d;
    const r0 = Math.floor((p.y - 19) / T), r1 = Math.floor((p.y - 1) / T);
    for (let r = r0; r <= r1; r++) {
      if (d > 0) { const c = Math.floor((p.x + 5) / T); if (this.solid(this.cell(c, r))) { p.x = c * T - 5.01; p.vx = Math.min(0, p.vx); } }
      if (d < 0) { const c = Math.floor((p.x - 5) / T); if (this.solid(this.cell(c, r))) { p.x = (c + 1) * T + 5.01; p.vx = Math.max(0, p.vx); } }
    }
  }

  private moveY(d: number) {
    const p = this.p, was = p.y; p.y += d;
    const c0 = Math.floor((p.x - 4) / T), c1 = Math.floor((p.x + 4) / T), air = !p.on; p.on = false; const ride = this.ride; this.ride = null;
    if (p.vy >= 0) {
      const r = Math.floor((p.y + 0.6) / T);
      for (let c = c0; c <= c1; c++) { const v = this.cell(c, r); if (this.solid(v) || (v === 2 && was <= r * T + 1)) { if (p.y + 0.6 >= r * T && was <= r * T + 9) { p.y = r * T; p.on = true; } } }
      if (!p.on) for (const e of this.ents) if (e.k === 'lift' && p.x > e.x - 4 && p.x < e.x + e.w + 4 && (e === ride || (was <= e.py + 3 && p.y >= e.y - 1.5))) { p.y = e.y; p.on = true; this.ride = e; break; }
      if (p.on) { if (air && p.vy > 160) p.squash = 0.16; p.vy = 0; }
    } else {
      const r = Math.floor((p.y - 20) / T); let best = -1, near = 99;
      for (let c = c0; c <= c1; c++) if (this.solid(this.cell(c, r))) { const q = Math.abs(c * T + 8 - p.x); if (q < near) { near = q; best = c; } }
      if (best >= 0) { p.y = (r + 1) * T + 20.01; p.vy = 30; this.bump(best, r); }
    }
  }

  private bump(c: number, r: number) {
    const i = r * this.lv.cols + c, v = this.cell(c, r), x = c * T + 8, y = r * T;
    if (v === 5 || v === 1 || v === 10 || v === 7) return;
    this.bumps.push({ c, r, t: 0 });
    for (const e of this.ents) if (e.k === 'foe' && !e.dead && Math.abs(e.x - x) < 14 && Math.abs(e.y - y) < 6) this.pop(e);
    if (v === 3) { this.grid[i] = 0; this.stars++; this.burst(x, y + 8, '#c0674a', 12, 120); this.shake = 0.08; }
    if (v === 4) {
      this.grid[i] = 5; const it = this.lv.items.get(i)!;
      if (it.kind === 'momo') { this.p.momo = 7; this.pops.push({ x, y: y - 6, icon: 'momo', t: 0 }); this.note('Momo power! Run right through them.'); this.burst(x, y - 4, '#fbf8f0', 24, 130); }
      else if (it.kind === 'stars') { this.stars += 5; this.pops.push({ x, y: y - 6, icon: 'star', t: 0 }); this.burst(x, y - 4, '#ecd96f', 16, 110); }
      else if (it.kind === 'skill') { this.learn(it.name, it.icon, x, y - 6); this.burst(x, y - 4, '#8fb487', 16, 110); }
      else { this.pops.push({ x, y: y - 6, icon: it.icon, t: 0 }); this.tag = `App rating ${it.value}`; this.note(it.name); this.burst(x, y - 4, '#ecd96f', 16, 110); }
    }
    if (v === 6) {
      this.grid[i] = 7; this.banks += 4; this.stars += 2; this.tag = `${this.banks} of 16 banks live`; this.pops.push({ x, y: y - 6, icon: 'phone', t: 0 }); this.burst(x, y, '#8fb487', 20, 120);
      if (this.banks === 16) { this.note('Revenue target hit: +$11,000'); this.stars += 5; }
    }
  }

  private pop(e: Extract<Ent, { k: 'foe' }>, n = 1) { e.dead = 0.01; this.stars += n; if (n > 1) this.pops.push({ x: e.x, y: e.y - 10, icon: '', t: 0, text: `X${n}` }); this.burst(e.x, e.y - 6, '#ecd96f', 10, 100); }

  private touch(dt: number) {
    const p = this.p;
    for (const e of this.ents) {
      if (e.k === 'star') { if (!e.got && Math.abs(e.x - p.x) < 12 && Math.abs(e.y - (p.y - 11)) < 16) { e.got = true; this.stars++; this.burst(e.x, e.y, '#ecd96f', 6, 60); } }
      else if (e.k === 'foe') {
        if (e.dead) { e.dead += dt; continue; }
        if (Math.abs(e.x - this.cam - VW / 2) > 260) continue;
        e.t += dt;
        if (e.fly) { e.x += e.vx * dt; e.y = e.y0 + Math.sin(e.t * 2.4) * 18; if (Math.abs(e.x - p.x) > 190 && e.x < p.x) e.x = p.x + 190; }
        else {
          e.x += e.vx * dt; const c = Math.floor((e.x + Math.sign(e.vx) * 8) / T), r = Math.round(e.y / T);
          if (this.solid(this.cell(c, r - 1)) || !this.cell(c, r)) { e.vx = -e.vx; e.x += e.vx * dt * 2; }
        }
        if (Math.abs(e.x - p.x) < 12 && p.y > e.y - 15 && p.y - 20 < e.y) {
          if (p.momo > 0) { this.pop(e); this.shake = 0.1; }
          else if (p.vy > 20 && p.y < e.y - 3) { this.pop(e, Math.min(5, ++p.combo)); this.freeze = 0.045; p.vy = this.held ? -JUMP : -200; p.on = false; }
          else this.hurt(p.x < e.x ? -1 : 1);
        }
      } else if (e.k === 'card') { if (!e.got && Math.abs(e.x - p.x) < 14 && Math.abs(e.y - (p.y - 11)) < 18) { e.got = true; if (!this.cards.includes(this.n)) this.cards.push(this.n); this.stars += 10; this.note(`Postcard found! ${this.cards.length} of ${LEVELS.length}`); this.burst(e.x, e.y, '#fbf8f0', 26, 130); }
      } else if (e.k === 'spring' || e.k === 'mate') {
        e.t += dt; const top = e.y - (e.k === 'mate' ? 18 : 9);
        if (e.k === 'mate' && e.line && Math.abs(e.x - p.x) < 70) { this.say(e.who, e.line, e.x, e.y - 24); e.line = ''; }
        if (p.vy > 0 && Math.abs(e.x - p.x) < 13 && p.y >= top && p.y < top + 11) { p.y = top; p.vy = e.k === 'mate' ? -392 : -400; p.on = false; e.t = 0; this.burst(e.x, top, '#fbf8f0', 6, 50); }
      } else if (e.k === 'talk') {
        if (!e.said && Math.abs(e.x - p.x) < 46) { e.said = true; if (e.ask) this.say('', e.ask, p.x, p.y, true); else this.say(e.who, e.line, e.x, e.y - 24, !e.who); }
        if (e.said && e.ask && !this.talk) { e.ask = ''; if (Math.abs(e.x - p.x) < 170) this.say(e.who, e.line, e.x, e.y - 24); }
        if (e.said && !e.ask && e.reply && !this.talk) { if (Math.abs(e.x - p.x) < 200) this.say('', e.reply, p.x, p.y, true); e.reply = ''; }
      } else if (e.k === 'hug') {
        if (!e.done && p.on && Math.abs(e.x - 11 - p.x) < 5) { e.done = true; p.hug = 1.6; p.face = 1; this.stars += 2; this.say(e.who, e.line, e.x, e.y - 26); this.burst(e.x - 5, e.y - 26, '#d9795f', 10, 60); if (e.tika) this.dressUp('jacket+tika+mala'); }
      } else if (e.k === 'scene' && !e.done && p.x > e.x && p.on) { e.done = true; this.roll('home'); }
    }
  }

  private fight(dt: number) {
    const def = this.lv.boss, p = this.p; if (!def) return;
    const a = def.at * T;
    if (!this.boss && p.x > a + 30) {
      const size: Record<Boss, [number, number]> = { clock: [36, 33], outage: [48, 26], records: [34, 50], queue: [18, 18], deadline: [36, 38] };
      const [w, h] = size[def.kind];
      this.boss = { kind: def.kind, x: a + 250, y: def.kind === 'outage' ? 64 : FLOOR, w, h, vx: 0, vy: 0, hp: 3 * LIFE, safe: 0, st: 'in', t: 0, n: 0, dead: 0, intro: 1, chip: 0, trail: [] };
      this.bossOn = true; this.note(def.hint); if (def.outfit) this.dressUp(def.outfit);
    }
    const b = this.boss; if (!b) return;
    if (b.dead) { b.dead += dt; if (b.dead < 1 && Math.random() < dt * 24) this.burst(b.x + (Math.random() - 0.5) * b.w, b.y - Math.random() * b.h, '#ecd96f', 8, 130); if (b.dead > 1.1 && this.bossOn) { this.bossOn = false; this.say('', def.won, p.x, p.y, true); } return; }
    b.safe = Math.max(0, b.safe - dt); b.chip = Math.max(0, b.chip - dt);
    // it drops out of the sky first
    if (b.intro > 0) { b.intro -= dt; const home = b.kind === 'outage' ? 64 : FLOOR, f = Math.min(1, (1 - b.intro) / 0.55); b.y = home - (1 - f * f) * 190; if (f >= 1 && !b.n) { b.n = 1; this.shake = 0.35; for (const d of [-1, 1]) this.burst(b.x + d * b.w / 2, home, '#fbf8f0', 14, 120); } if (b.intro <= 0) { b.n = 0; b.y = home; b.t = 0; } return; }
    b.t += dt;
    const lo = a + b.w / 2 + 4, hi = a + VW - b.w / 2 - 4, left = lives(b), rage = 1 + (3 - left) * 0.22, go = (s: string) => { b.st = s; b.t = 0; };
    if (b.kind === 'clock') {
      if (b.st === 'in') { if (b.t > 0.9 / rage) { go('hop'); b.vy = -250; b.vx = Math.sign(p.x - b.x) * 74 * rage; } }
      else { b.vy += 700 * dt; b.y += b.vy * dt; b.x = Math.max(lo, Math.min(hi, b.x + b.vx * dt)); if (b.y >= FLOOR) { b.y = FLOOR; go('in'); this.shake = 0.18; for (const d of [-1, 1]) this.shots.push({ k: 'wave', x: b.x + d * 18, y: FLOOR, vx: d * 104 * rage, vy: 0, t: 0 }); } }
    } else if (b.kind === 'outage') {
      if (b.st === 'in') {
        b.x += (a + 160 + Math.sin(this.t * 1.3) * 110 - b.x) * dt * 2; b.y += (62 - b.y) * dt * 4;
        if (b.t > 1.05 / rage) { b.t = 0; if (b.n++ < 5 - left) this.shots.push({ k: 'bolt', x: p.x + p.vx * 0.35, y: FLOOR, vx: 0, vy: 0, t: 0 }); else { b.n = 0; go('drop'); } }
      } else { b.y += (FLOOR - 2 - b.y) * Math.min(1, dt * 7); if (b.t > 2.2) go('in'); }
    } else if (b.kind === 'records') {
      b.h = 8 + left * 14; b.x = Math.max(lo, Math.min(hi, b.x + Math.sign(p.x - b.x) * 13 * rage * dt));
      if (b.t > 1.25 / rage) { b.t = 0; const d = p.x - b.x; this.shots.push({ k: 'file', x: b.x, y: b.y - b.h, vx: Math.max(-150, Math.min(150, d * 0.95)), vy: -190, t: 0 }); }
    } else if (b.kind === 'queue') {
      if (!b.vx) b.vx = -58; b.x += b.vx * rage * dt; if (b.x < lo) b.vx = 58; if (b.x > hi) b.vx = -58;
      b.trail.unshift({ x: b.x }); if (b.trail.length > 400) b.trail.length = 400;
    } else if (b.kind === 'deadline') {
      if (b.st === 'in') { if (b.t > 0.95 / rage) { go('charge'); b.vx = Math.sign(p.x - b.x) * 215 * rage; } }
      else if (b.st === 'charge') { b.x += b.vx * dt; if (b.x < lo || b.x > hi) { b.x = Math.max(lo, Math.min(hi, b.x)); go('stuck'); this.shake = 0.3; this.burst(b.x + Math.sign(b.vx) * 18, b.y - 16, '#fbf8f0', 14, 120); } }
      else if (b.t > 1.3) go('in');
    }
    // land on it to hurt it; walk into it and it hurts you
    for (const q of this.bossParts()) {
      if (Math.abs(q.x - p.x) > q.w / 2 + 5 || p.y < q.y - q.h || p.y - 20 > q.y) continue;
      if (p.vy > 0 && p.y < q.y - q.h + 13) {
        p.vy = this.held ? -JUMP : -225; p.on = false;
        if (b.safe <= 0) { b.safe = 1.3; this.shake = 0.25; this.freeze = 0.07; this.stars += 2; this.burst(q.x, q.y - q.h, '#d9795f', 22, 140); if (b.kind === 'outage') go('in'); this.wound(LIFE, q.x, q.y - q.h); }
      } else if (b.safe <= 0) this.hurt(p.x < q.x ? -1 : 1);
      break;
    }
  }

  /** Take some health off the boss. The last bit ends it, in slow motion. */
  private wound(n: number, x: number, y: number) {
    const b = this.boss!; b.hp = Math.max(0, b.hp - n); if (b.hp) return;
    b.dead = 0.01; this.slow = 0.9; this.shake = 0.4; this.shots = []; this.stars += 5; const s = this.lv.clear.skill; if (s) this.learn(s[0], s[1], x, y - 8);
  }

  bossParts() {
    const b = this.boss; if (!b || b.dead) return [];
    if (b.kind !== 'queue') return [{ x: b.x, y: b.y, w: b.w, h: b.h }];
    const gap = Math.max(1, Math.round(19 / ((58 * (1 + (3 - lives(b)) * 0.22)) / 120)));
    return Array.from({ length: 2 + lives(b) }, (_, i) => ({ x: b.trail[i * gap]?.x ?? b.x + i * 19, y: FLOOR, w: 17, h: 18 }));
  }

  private flying(dt: number) {
    const p = this.p;
    for (const s of this.shots) {
      s.t += dt; s.x += s.vx * dt; s.y += s.vy * dt; const c = Math.floor(s.x / T), r = Math.floor(s.y / T);
      if (s.k === 'plane') {
        s.y += Math.sin(s.t * 9) * 0.4;
        // paper planes lean toward whatever is in front of them
        const b = this.boss, ahead = (x: number) => (x - s.x) * s.vx > 0, parts = b && !b.dead && b.intro <= 0 ? this.bossParts() : [];
        const near = [...parts.map((q) => ({ x: q.x, y: q.y - q.h / 2, d: Math.abs(q.x - s.x) })), ...this.ents.flatMap((e) => (e.k === 'foe' && !e.dead && Math.abs(e.x - s.x) < 100 && Math.abs(e.y - 7 - s.y) < 50 ? [{ x: e.x, y: e.y - 7, d: Math.abs(e.x - s.x) }] : []))].filter((q) => ahead(q.x)).sort((x, y) => x.d - y.d)[0];
        s.vy += ((near ? Math.max(-190, Math.min(190, (near.y - s.y) * 6)) : 0) - s.vy) * Math.min(1, dt * 9);
        const q = parts.find((o) => Math.abs(o.x - s.x) < o.w / 2 + 5 && s.y > o.y - o.h - 5 && s.y < o.y + 4);
        if (b && q) { s.t = 99; if (b.safe <= 0 && b.chip <= 0) { b.chip = 0.25; if (b.kind !== 'queue' && b.kind !== 'outage') b.x += Math.sign(s.vx) * 3; this.stars++; this.burst(s.x, s.y, '#d9795f', 10, 110); this.wound(1, q.x, q.y - q.h); if (b.dead) break; } else this.burst(s.x, s.y, '#fbf8f0', 5, 60); continue; }
        if (s.t > (parts.length ? 1.15 : 0.75) || this.solid(this.cell(c, r))) { s.t = 99; this.burst(s.x, s.y, '#fbf8f0', 4, 40); }
        for (const e of this.ents) if (e.k === 'foe' && !e.dead && Math.abs(e.x - s.x) < 12 && Math.abs(e.y - 7 - s.y) < 13) { this.pop(e); s.t = 99; }
        for (const o of this.shots) if (o.k === 'file' && o.t < 50 && Math.hypot(o.x - s.x, o.y - s.y) < 14) { o.t = 99; s.t = 99; this.burst(o.x, o.y, '#fbf8f0', 8); }
      } else if (s.k === 'wave') { if (s.t > 2.4 || (this.bossOn && (s.x < this.cam || s.x > this.cam + VW))) s.t = 99; if (Math.abs(s.x - p.x) < 9 && p.y > FLOOR - 9) this.hurt(Math.sign(s.vx)); }
      else if (s.k === 'file') { s.vy += 330 * dt; if (s.y > FLOOR - 6) { s.t = 99; this.burst(s.x, FLOOR - 4, '#fbf8f0', 6, 60); } else if (Math.abs(s.x - p.x) < 11 && Math.abs(s.y - (p.y - 10)) < 15) { this.hurt(Math.sign(s.vx) || 1); s.t = 99; } }
      else if (s.k === 'bolt') { if (s.t > 0.75 && s.t < 0.95) { if (this.shake < 0.05) this.shake = 0.12; if (Math.abs(s.x - p.x) < 11) this.hurt(p.x < s.x ? -1 : 1); } if (s.t > 1) s.t = 99; }
    }
    this.shots = this.shots.filter((s) => s.t < 50);
  }

  private roll(kind: Cine['kind']) {
    const p = this.p, home = this.ents.find((e) => e.k === 'deco' && e.type === 'familyhome');
    this.mode = 'scene'; this.t = 0; this.talk = null; p.vx = p.vy = 0; p.hug = 0; this.held = true; this.shots = [];
    this.cine = { kind, t: 0, view: 'level', x0: p.x, door: (home?.x ?? 0) + 68, lit: [], open: false, hidden: false, dawn: 0, shoot: 0, cam: this.cam, cheer: false };
  }
  takeOff() {
    this.mode = 'fly'; this.cine = null; this.t = 0; this.iris = 0; this.talk = null;
    Object.assign(this.fly, { y: 80, vy: 0, k: 0, part: 0, wipe: 0, inv: 0, stars: Array.from({ length: 9 }, (_, i) => ({ x: 380 + i * 58, y: 84 + Math.sin(i * 1.3) * 42, on: true })), storms: [{ x: 560, y: 60 }, { x: 760, y: 120 }] });
  }
  /** Skip the whole cutscene. */
  skip() { if (this.cine) this.beat(BEATS[this.cine.kind].at(-1)!); }

  /** Cutscenes. Everything is worked out from the scene's clock, so a press can jump to the next beat. */
  private play(dt: number, k: Keys) {
    const c = this.cine!, press = k.jump || k.hit, tap = press && !this.held; this.held = press;
    this.beat(tap && c.t > 0.4 ? BEATS[c.kind].find((b) => b > c.t + 0.05) ?? c.t + dt : c.t + dt);
  }
  private beat(to: number) {
    const c = this.cine!, p = this.p, was = c.t, t = (c.t = to), at = (s: number) => was < s && t >= s, span = (a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));
    const family = this.ents.filter((e): e is Extract<Ent, { k: 'hug' }> => e.k === 'hug'), x = p.x;
    if (c.kind === 'bye') {
      // at the plane, one look back
      c.cam = t < 2.9 ? family[2].at - 160 : this.lv.end * T - 160; p.face = t < 3.1 ? -1 : 1; c.cheer = t > 0.6; c.hidden = t > 3.7;
      if (at(0.7)) this.say('', 'They cheered me out the door anyway.', family[2].at, FLOOR - 40);
      if (at(2.9)) this.talk = null;
      if (at(4.1)) this.takeOff();
      return;
    }
    if (c.kind === 'call') {
      // the end: his mother asked him to call every day
      c.view = t < 0.5 ? 'level' : 'call'; this.iris = t < 0.5 ? 1 - span(0, 0.45) : t < 9.2 ? span(0.5, 1) : 1 - span(9.4, 9.95); c.cheer = t > 7.6;
      const says = (who: string, s: string, sx: number, sy: number) => { this.say(who, s, sx, sy); this.talk!.fix = true; this.talk!.left = 1.7; };
      if (at(2.2)) says('aama', 'Did you eat?', 207, 88); if (at(4)) says('', 'Yes, Aama.', 76, 88); if (at(5.8)) says('bhai', "Where's my present?", 234, 100); if (at(7.6)) says('', 'Coming soon.', 76, 88);
      if (t >= 10) { this.cine = null; this.iris = 1; this.mode = 'end'; }
      return;
    }
    // in the front door, and up through the house
    c.open = (t > 0.8 && t < 1.5) || (t > 11.9 && t < 17.4); c.hidden = t > 1.15 && t < 12.1; c.lit = t < 1.4 ? [] : t < 1.9 ? [1] : t < 2.6 ? [1, 4] : t > 11.6 && t < 12 ? [1] : [];
    // the last night on the terrace
    c.view = t >= 2.6 && t < 11.6 ? 'terrace' : 'level'; c.shoot = span(8.5, 9.6); c.dawn = span(9.3, 11.1);
    const mine = (s: string) => { this.say('', s, 133, 80); this.talk!.fix = true; this.talk!.left = 1.65; };
    if (at(3.2)) mine('Is this it?'); if (at(5)) mine('I can do more.'); if (at(6.8)) mine('I want to learn more.');
    // morning: he comes out with one suitcase, and then they all do
    if (at(11.6)) { this.dawn = 1; this.talk = null; this.dressUp('jacket'); this.spin = 0; this.bits = []; }
    const stand = c.door + 34; p.x = t < 11.6 ? c.x0 + (c.door - c.x0) * span(0, 1.1) : c.door + 34 * span(12.2, 13.1); p.y = FLOOR; p.on = true;
    p.vx = p.x > x ? 60 : 0; p.step += Math.min(3, p.x - x); p.face = t > 13.6 && t < 15.2 ? -1 : 1;
    if (at(12.4)) { this.say('', 'One suitcase.', p.x, p.y, true); }
    family.reverse().forEach((e, i) => { const go = 13.9 + i * 0.4, pace = [118, 100, 88, 66, 52][i] ?? 80, k = span(go, go + (e.at - c.door) / pace); e.out = t >= go; e.walk = k > 0 && k < 1; e.x = c.door + (e.at - c.door) * k; });
    if (at(15.4)) this.say('', 'They all came out to say goodbye.', stand, p.y, true);
    c.cam = t < 11.6 ? c.door - 170 : t < 13.7 ? c.door - 130 : stand - 62;
    this.iris = t < 2.2 ? 1 : t < 2.6 ? 1 - span(2.2, 2.58) : t < 11.1 ? span(2.6, 3.1) : t < 11.6 ? 1 - span(11.15, 11.55) : span(11.6, 12.1);
    if (at(2.6) || at(11.6)) this.cam = c.cam;
    if (t >= 17.8) { this.iris = 1; this.mode = 'run'; this.cine = null; p.vx = 0; p.face = 1; }
  }

  private pole(dt: number) {
    const p = this.p, lv = this.lv; p.vx = 0;
    if (this.t < 0.7) { p.y = this.poleY + (FLOOR - this.poleY) * Math.min(1, this.t / 0.6); p.on = false; }
    else if (!this.banner) { p.y = FLOOR; p.on = true; this.banner = lv.clear.title; this.bannerSub = lv.clear.line; this.spin = 0.7; this.outfit = lv.clear.outfit; this.burst(p.x, p.y - 14, '#ecd96f', 40, 150); }
    else if (this.t > 2.2 && this.n < LEVELS.length - 1) { p.face = 1; p.x += 70 * dt; p.step += 70 * dt; }
    if (this.t > 3.6) { if (this.n < LEVELS.length - 1) { this.mode = 'next'; } else this.roll('call'); }
  }

  private flight(dt: number, k: Keys) {
    const f = this.fly; f.inv = Math.max(0, f.inv - dt);
    const want = k.down ? 120 : k.up || k.jump ? -120 : 36; f.vy += (want - f.vy) * Math.min(1, dt * 6); f.y = Math.max(24, Math.min(142, f.y + f.vy * dt));
    if (!(f.wipe > 0 && f.wipe < 0.5)) f.k = Math.min(1, f.k + dt / (f.part === 2 ? 4.6 : 6));
    if (f.wipe > 0) { const was = f.wipe; f.wipe = Math.min(1, f.wipe + dt / 1.8); if (was < 0.5 && f.wipe >= 0.5) { f.part++; f.k = 0; f.stars = f.part === 1 ? Array.from({ length: 9 }, (_, i) => ({ x: 380 + i * 58, y: 84 - Math.sin(i * 1.3) * 42, on: true })) : []; f.storms = f.part === 1 ? [{ x: 520, y: 118 }, { x: 700, y: 56 }] : []; } if (f.wipe >= 1) f.wipe = 0; }
    else if (f.k >= 1) { if (f.part < 2) f.wipe = 0.001; else this.mode = 'next'; }
    if (f.part < 2) {
      for (const s of f.stars) { s.x -= 88 * dt; if (s.on && Math.abs(s.x - 92) < 36 && Math.abs(s.y - f.y) < 17) { s.on = false; this.stars++; this.burst(s.x, s.y, '#ecd96f', 8); } }
      for (const s of f.storms) { s.x -= 104 * dt; if (f.inv <= 0 && Math.abs(s.x - 92) < 36 && Math.abs(s.y - f.y) < 20) { f.inv = 1.4; this.shake = 0.3; const l = Math.min(3, this.stars); this.stars -= l; this.burst(92, f.y, '#ecd96f', 12, 120); } }
    }
  }

  /** A simple player for the checks: runs right, jumps what's in the way, fights bosses. */
  bot(): Keys {
    const k = noKeys(), p = this.p, b = this.boss;
    if (this.mode === 'fly') { const s = this.fly.stars.find((q) => q.on && q.x > 80), st = this.fly.storms.find((q) => q.x > 50 && q.x < 210); const y = st && Math.abs(st.y - this.fly.y) < 40 ? (st.y > 84 ? 50 : 125) : s?.y ?? 80; k.up = y < this.fly.y - 4; k.down = y > this.fly.y + 4; return k; }
    if (this.mode !== 'run') return k;
    const rise = !p.on && p.vy < 0;
    if (b && !b.dead && this.bossOn) {
      const part = this.bossParts().sort((x, y) => Math.abs(x.x - p.x) - Math.abs(y.x - p.x))[0], a = this.lv.boss!.at * T;
      const wave = this.shots.some((s) => s.k === 'wave' && Math.abs(s.x - p.x) < 34 && Math.sign(s.vx) !== Math.sign(s.x - p.x)), bolt = this.shots.find((s) => s.k === 'bolt' && Math.abs(s.x - p.x) < 22);
      if (this.thrower) { const d = part.x - p.x, far = Math.abs(d) > 70; k.hit = true; if (bolt) { k.left = bolt.x > p.x; k.right = !k.left; } else if (!far) { k.jump = p.on && !this.held || rise; k.right = d > 0 ? p.x < a + 50 : p.x < a + VW - 50; k.left = !k.right; } else if (p.face !== Math.sign(d)) { k.right = d > 0; k.left = !k.right; } if (wave && p.on && !this.held) k.jump = true; return k; }
      const d = part.x - p.x, high = b.kind === 'outage' && b.st !== 'drop';
      if (bolt) { k.left = bolt.x > p.x; k.right = !k.left; }
      else if (b.safe > 0.25 || high) { const away = p.x < a + 60 ? 1 : p.x > a + VW - 60 ? -1 : -Math.sign(d); if (Math.abs(d) < 90) { k.left = away < 0; k.right = away > 0; if (Math.abs(d) < 50 && !high && p.on) k.jump = true; } }
      else { if (Math.abs(d) > 5) { k.right = d > 0; k.left = d < 0; } if (p.on && Math.abs(d) < 62) k.jump = true; }
      if (wave && p.on) k.jump = true; if (rise) k.jump = true; if (this.held && p.on) k.jump = false;
      return k;
    }
    k.right = true;
    const c = Math.floor(p.x / T), r = Math.round(p.y / T) - 1;
    const foe = this.ents.find((e) => e.k === 'foe' && !e.dead && e.x > p.x - 4 && e.x - p.x < 44 && Math.abs(e.y - p.y) < 34);
    const tall = [1, 2, 3].map((i) => { let h = 0; for (let q = r; q > 0 && this.solid(this.cell(c + i, q)); q--) h++; return h; });
    // a wall too tall, or a gap too wide: use the teammate or the spring in front of it
    const needs = (x: number) => { const q0 = Math.floor(x / T); let gap = 0, wall = 0; for (let i = 1; i <= 9; i++) { let h = 0; for (let q = 8; q > 0 && this.solid(this.cell(q0 + i, q)); q--) h++; if (i < 5) wall = Math.max(wall, h); if (!this.cell(q0 + i, 9)) gap++; } return wall > 3 || gap > 6; };
    const boost = this.ents.find((e): e is Extract<Ent, { k: 'mate' | 'spring' }> => (e.k === 'mate' || e.k === 'spring') && Math.abs(e.x - p.x) < 70 && needs(e.x));
    if (boost && boost.t < 1.5) { k.right = true; k.jump = p.vy < 0; return k; }
    if (boost && p.y > 80 && p.x < boost.x + 60) {
      const d = boost.x - p.x;
      if (p.on) { if (Math.abs(d) < 16) { k.left = true; return k; } k.right = d > 0; k.left = d < 0; if (Math.abs(d) < 40 && !this.held) k.jump = true; }
      else { const e = d - p.vx * 0.12; k.right = e > 3; k.left = e < -3; k.jump = p.vy < 0; }
      return k;
    }
    const gapAt = (x: number) => { for (let q = r + 1; q < ROWS; q++) if (this.cell(Math.floor(x / T), q)) return false; return !this.ents.some((e) => e.k === 'lift' && x > e.x && x < e.x + e.w && e.y >= p.y - 4); };
    if (p.on) {
      const ahead = gapAt(p.x + 12);
      if (ahead) {
        // is there something to land on within a jump?
        const lift = this.ents.find((e): e is Extract<Ent, { k: 'lift' }> => e.k === 'lift' && e.x + e.w > p.x + 14 && e.x < p.x + 110);
        let land = false; for (let i = 1; i <= 6; i++) for (let q = Math.max(1, r - 2); q < ROWS; q++) if (this.cell(c + i, q) && gapAt(p.x + 12) && i > 1) land = true;
        if (land || (lift && lift.x - p.x < 62 && lift.y > p.y - 40)) k.jump = true; else k.right = false;
      } else if (tall[0] || tall[1] || foe) k.jump = true;
      if (this.held) k.jump = false;
    } else { k.jump = rise; const lift = this.ents.find((e): e is Extract<Ent, { k: 'lift' }> => e.k === 'lift' && Math.abs(e.x + e.w / 2 - p.x) < 40 && e.y > p.y - 6); if (lift && p.vy > 0 && gapAt(p.x) ) { k.right = p.x < lift.x + lift.w / 2 + 6; k.left = p.x > lift.x + lift.w - 6; } }
    return k;
  }
}
