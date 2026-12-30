// The side-scroller's levels. Positions are in tiles (16 px): x from the left, row 0 at the top, ground on row 9.
// Change a line, move an enemy or add a block here. The rules are in world.ts, the pictures in draw.ts.
export const T = 16, ROWS = 12;
/** 1 ground, 2 thin platform, 3 brick, 4 item block, 5 used block, 6 bank, 7 live bank, 8 belt right, 9 belt left, 10 step */
export type Item = { kind: 'stars' } | { kind: 'momo' } | { kind: 'skill'; name: string; icon: string } | { kind: 'rate'; name: string; value: string; icon: string };
export type Foe = 'clock' | 'bug' | 'file' | 'ticket' | 'deadline';
export type Tip = 'run' | 'jump' | 'throw' | 'sprint';
export type Ent =
  | { k: 'star'; x: number; y: number; got?: boolean }
  | { k: 'foe'; look: Foe; x: number; y: number; vx: number; vy: number; fly: boolean; y0: number; dead: number; t: number }
  | { k: 'lift'; x: number; y: number; w: number; x0: number; y0: number; dx: number; dy: number; per: number; px: number; py: number }
  | { k: 'spring'; x: number; y: number; t: number }
  | { k: 'mate'; who: string; x: number; y: number; t: number; line: string }
  | { k: 'talk'; who: string; x: number; y: number; line: string; said?: boolean; reply?: string; ask?: string }
  | { k: 'hug'; who: string; x: number; y: number; line: string; done?: boolean; tika?: boolean; at: number; out?: boolean; walk?: boolean }
  | { k: 'scene'; x: number; y: number; done?: boolean }
  | { k: 'card'; x: number; y: number; got?: boolean }
  | { k: 'tip'; x: number; y: number; what: Tip }
  | { k: 'deco'; type: string; x: number; sign?: string; note?: string };
/** Who everyone is: the name on their sign and in their speech bubble, and a second line if it helps. */
export const CAST: Record<string, [string, string?]> = {
  student: ['Classmate'], sellerAU: ['Seller', 'Australia'], sellerEU: ['Seller', 'Europe'], sellerUS: ['Seller', 'USA'],
  manager: ['Manager'], exec: ['Executive'], supervisor: ['Supervisor'], intern: ['Intern'], intern2: ['Intern'], junior: ['Junior'],
  hajurbuwa: ['Hajurbuwa', 'Grandpa'], hajuraama: ['Hajuraama', 'Grandma'], buwa: ['Buwa', 'Dad'], aama: ['Aama', 'Mom'], bhai: ['Bhai', 'Brother'],
  me: ['Darpan'], prof: ['Professor'], friend: ['Friend'],
};
export type Boss = 'clock' | 'outage' | 'records' | 'queue' | 'deadline';
export type Level = {
  id: string; name: string; when: string; look: 'roofs' | 'windows' | 'bank' | 'belts' | 'night' | 'snow';
  outfit: string; clear: { outfit: string; title: string; line: string; skill?: [string, string] };
  boss?: { kind: Boss; at: number; name: string; outfit?: string; hint: string; won: string }; end: number; plane?: boolean; ice?: boolean;
  cols: number; grid: Uint8Array; items: Map<number, Item>; ents: Ent[];
};

class Build {
  grid: Uint8Array; items = new Map<number, Item>(); ents: Ent[] = [];
  constructor(public cols: number) { this.grid = new Uint8Array(cols * ROWS); }
  set(x: number, r: number, v: number) { if (x >= 0 && x < this.cols && r >= 0 && r < ROWS) this.grid[r * this.cols + x] = v; }
  /** Solid ground from x0 to x1. */
  g(x0: number, x1: number) { for (let x = x0; x <= x1; x++) for (let r = 9; r < ROWS; r++) this.set(x, r, 1); return this; }
  /** Thin platform you can jump up through. */
  p(x: number, r: number, n: number) { for (let i = 0; i < n; i++) this.set(x + i, r, 2); return this; }
  /** Solid step, from row r down to the ground. */
  h(x: number, r: number, n = 1) { for (let i = 0; i < n; i++) for (let q = r; q < 9; q++) this.set(x + i, q, 10); return this; }
  br(x: number, r: number, n = 1) { for (let i = 0; i < n; i++) this.set(x + i, r, 3); return this; }
  q(x: number, r: number, item: Item = { kind: 'stars' }) { this.set(x, r, 4); this.items.set(r * this.cols + x, item); return this; }
  skill(x: number, r: number, name: string, icon: string) { return this.q(x, r, { kind: 'skill', name, icon }); }
  bank(x: number, r: number) { this.set(x, r, 6); return this; }
  belt(x0: number, x1: number, dir: 1 | -1) { this.g(x0, x1); for (let x = x0; x <= x1; x++) this.set(x, 9, dir > 0 ? 8 : 9); return this; }
  /** A row of stars; `arc` lifts the middle, for jumps. */
  s(x: number, r: number, n: number, arc = 0) { for (let i = 0; i < n; i++) this.ents.push({ k: 'star', x: (x + i) * T + 8, y: r * T + 8 - Math.sin(((i + 0.5) / n) * Math.PI) * arc * T }); return this; }
  e(look: Foe, x: number, r = 8) { this.ents.push({ k: 'foe', look, x: x * T + 8, y: (r + 1) * T, vx: -26, vy: 0, fly: false, y0: 0, dead: 0, t: x }); return this; }
  f(look: Foe, x: number, r: number) { this.ents.push({ k: 'foe', look, x: x * T + 8, y: r * T, vx: -30, vy: 0, fly: true, y0: r * T, dead: 0, t: x }); return this; }
  lift(x: number, r: number, w: number, dx: number, dy: number, per: number) { this.ents.push({ k: 'lift', x: x * T, y: r * T, w: w * T, x0: x * T, y0: r * T, dx: dx * T, dy: dy * T, per, px: x * T, py: r * T }); return this; }
  spring(x: number, r = 8) { this.ents.push({ k: 'spring', x: x * T + 8, y: (r + 1) * T, t: 9 }); return this; }
  mate(x: number, who: string, line: string) { this.ents.push({ k: 'mate', who, x: x * T + 8, y: 9 * T, t: 9, line }); return this; }
  talk(x: number, who: string, line: string, reply?: string, r = 8) { this.ents.push({ k: 'talk', who, x: x * T + 8, y: (r + 1) * T, line, reply }); return this; }
  /** You ask first, and they answer. */
  ask(x: number, who: string, ask: string, line: string) { this.ents.push({ k: 'talk', who, x: x * T + 8, y: 9 * T, line, ask }); return this; }
  hug(x: number, who: string, line: string, tika = false) { this.ents.push({ k: 'hug', who, x: x * T + 8, y: 9 * T, line, tika, at: x * T + 8 }); return this; }
  /** The cutscene at home starts here. It needs a 'familyhome' a little further on. */
  scene(x: number) { this.ents.push({ k: 'scene', x: x * T, y: 9 * T }); return this; }
  /** The level's one hidden postcard. */
  card(x: number, r: number) { this.ents.push({ k: 'card', x: x * T + 8, y: r * T + 8 }); return this; }
  /** A control shown in the world: keys on a computer, a tapping hand on a phone. */
  tip(x: number, r: number, what: Tip) { this.ents.push({ k: 'tip', x: x * T, y: r * T, what }); return this; }
  deco(type: string, x: number, sign?: string, note?: string) { this.ents.push({ k: 'deco', type, x: x * T, sign, note }); return this; }
}

type Head = Omit<Level, 'grid' | 'items' | 'ents'>;
const make = (head: Head, lay: (b: Build) => void) => (): Level => { const b = new Build(head.cols); lay(b); return { ...head, grid: b.grid, items: b.items, ents: b.ents }; };

export const LEVELS: (() => Level)[] = [
  make({
    id: 'islington', name: 'Islington', when: 'Kathmandu, until 2023', look: 'roofs', outfit: 'home', cols: 110, end: 99,
    boss: { kind: 'clock', at: 74, name: 'The Clock', hint: 'Jump its waves. Stomp it, or throw planes.', won: 'Time management: beaten.' },
    clear: { outfit: 'gown', title: 'First Class Honours', line: 'Ping from work: promoted to team lead.', skill: ['Computing degree, First Class', 'medal'] },
  }, (b) => b
    .g(0, 15).deco('college', 5, 'ISLINGTON', 'CLOSED: COVID-19').talk(4, 'student', 'Covid shut the campus.', 'Class moved home.')
    .tip(2.5, 4, 'run').tip(14, 4, 'jump').tip(23.5, 3, 'throw').s(12, 7, 3).s(16, 6, 2, 1)
    .g(18, 32).br(20, 5).q(21, 5, { kind: 'momo' }).br(22, 5).e('clock', 25).p(26, 6, 4).s(26, 5, 4).e('clock', 30)
    .s(33, 6, 3, 1.5).g(36, 46).tip(39, 2, 'sprint').talk(37, '', 'Class by day. Client work by night.').h(41, 8).h(42, 7).h(43, 6, 2).s(43, 4, 2).e('clock', 39)
    .p(47, 6, 2).p(50, 5, 2).s(50, 4, 2).f('clock', 52, 5)
    .g(53, 65).e('clock', 57).spring(59).p(60, 3, 4).s(60, 2, 4).q(61, 6).e('clock', 63).talk(64, '', 'Assignment due tomorrow. Sleep? Later.')
    .s(66, 6, 2, 1).card(62, 1).g(68, 109).deco('stupa', 95)),
  make({
    id: 'proshore', name: 'Proshore', when: 'Remote, 2021 to 2023', look: 'windows', outfit: 'support', cols: 112, end: 101,
    boss: { kind: 'outage', at: 76, name: 'The Outage', outfit: 'pyjamas', hint: 'Dodge the lightning. Planes reach it up there.', won: '14 straight days. Everything syncs again.' },
    clear: { outfit: 'support', title: 'Key Contributor Award', line: '14 straight days to bring it back.', skill: ['Leading through a crisis', 'shield'] },
  }, (b) => b
    .g(0, 11).talk(5, 'sellerAU', 'Can the app sync my stock to Etsy too?').q(8, 5, { kind: 'rate', name: 'Etsy sync shipped', value: '4.7', icon: 'board' })
    .s(12, 6, 2, 1).g(14, 23).e('bug', 18).skill(17, 5, 'PHP and Laravel', 'code').q(18, 5, { kind: 'momo' }).e('bug', 21)
    .lift(25, 8, 3, 3, 0, 4.2).s(25, 6, 5)
    .g(32, 40).talk(33, 'sellerEU', 'Love it. Can it pull in eBay orders too?').q(36, 5, { kind: 'rate', name: 'eBay sync shipped', value: '4.8', icon: 'phones' }).e('bug', 38)
    .p(42, 6, 3).s(42, 5, 3).p(46, 6, 3).s(46, 4, 3).f('bug', 49, 4)
    .g(50, 58).skill(52, 5, 'Scrum', 'board').e('bug', 54).e('bug', 57).spring(56)
    .p(59, 4, 3).s(59, 3, 3).p(63, 5, 3).skill(64, 2, 'Public speaking', 'mic')
    .card(60, 1).g(67, 111).talk(69, 'sellerUS', "Orders aren't syncing!", "I'm on it.")),
  make({
    id: 'f1soft', name: 'F1Soft', when: 'Kathmandu, 2023 to 2024', look: 'bank', outfit: 'office', cols: 110, end: 99,
    boss: { kind: 'records', at: 74, name: '100,000 Records', hint: 'Planes knock files out of the air.', won: 'All moved. Zero data loss.' },
    clear: { outfit: 'office', title: '100,000+ records moved', line: 'Zero data loss, zero rollbacks.', skill: ['Data migration', 'database'] },
  }, (b) => b
    .g(0, 16).deco('tower', 1, 'F1SOFT').talk(9, 'manager', 'Get 16 banks live. Bump them!').bank(12, 5).e('file', 14)
    .h(17, 8).h(18, 7).h(19, 6, 2).s(19, 4, 2).s(21, 4, 3, 1)
    .g(24, 33).bank(26, 5).e('file', 28).skill(29, 5, 'Large Scale Scrum', 'teams').e('file', 32)
    .lift(35, 8, 3, 0, -3, 3.6).s(35, 3, 3).p(39, 5, 2)
    .g(41, 50).bank(43, 5).spring(46).p(47, 3, 4).s(47, 2, 4).card(50, 0.7).e('file', 48).f('file', 51, 5)
    .s(51, 6, 2, 1).g(53, 62).bank(55, 5).q(56, 5, { kind: 'momo' }).e('file', 58).skill(58, 5, 'Multi-client delivery', 'phones').talk(61, 'exec', 'We go live Friday. Right?', 'On it.')
    .p(64, 6, 2).s(64, 5, 2).g(67, 109)),
  make({
    id: 'amnil', name: 'AMNIL', when: 'Kathmandu, 2024 to 2025', look: 'belts', outfit: 'blazer', cols: 112, end: 101,
    boss: { kind: 'queue', at: 76, name: 'The 3-Day Queue', hint: 'Stomp it or throw planes. It gets shorter.', won: '3 days, down to under an hour.' },
    clear: { outfit: 'blazer', title: 'Under an hour', line: 'Opening an account used to take 3 days.', skill: ['CDD and ECDD compliance', 'idcheck'] },
  }, (b) => b
    .g(0, 9).deco('office', 1, 'AMNIL').talk(7, 'supervisor', 'I need you to lead this team.', "I'm ready.")
    .belt(10, 19, 1).e('ticket', 14).s(12, 6, 4, 1).e('ticket', 18)
    .g(20, 30).mate(24.6, 'intern', 'Jump on my shoulders!').h(26, 5, 2).s(24, 3, 3).card(27.5, 1).skill(29, 5, 'Core banking integrations', 'bank')
    .s(31, 6, 2, 1).belt(33, 42, -1).e('ticket', 36).br(37, 5).q(38, 5, { kind: 'momo' }).br(39, 5).e('ticket', 41)
    .lift(44, 7, 3, 3, -2, 4.4).s(45, 4, 4)
    .g(51, 63).e('ticket', 53).mate(57.6, 'junior', 'Up you go!').h(59, 4, 2).s(59, 1, 2).skill(62, 5, 'Mentoring PMs', 'mentor').talk(63, 'intern2', 'Client wants it yesterday.', 'Then we cut scope, not quality.')
    .p(65, 6, 2).s(65, 5, 2).g(68, 111)),
  make({
    id: 'flight', name: 'Leaving home', when: '2025', look: 'night', outfit: 'sweater', cols: 84, end: 66, plane: true,
    clear: { outfit: 'jacket+tika+mala', title: 'Kathmandu to Ohio', line: '2025.' },
  }, (b) => b
    .g(0, 9).s(4, 6, 3).talk(5, '', 'The last night at home.').s(10, 6, 2, 1)
    .g(12, 19).p(14, 6, 3).s(14, 5, 3).card(15, 2).s(20, 5, 2, 1)
    .g(22, 83).deco('familyhome', 33).scene(32.5)
    .hug(42, 'hajurbuwa', 'Our blessings go with you.').hug(45, 'hajuraama', 'Come, let me put your tika.', true)
    .hug(48, 'buwa', "Go. We're proud of you.").hug(51, 'aama', 'Eat on time. Call every day.').hug(54, 'bhai', 'Bring me something from America!').s(57, 7, 7)),
  make({
    id: 'wright-state', name: 'Wright State', when: 'Fairborn, Ohio. Now.', look: 'snow', outfit: 'raider', cols: 114, end: 103, ice: true,
    boss: { kind: 'deadline', at: 78, name: 'The Deadline', hint: 'Jump over its charge. Then hit it.', won: 'Submitted. With a minute to spare.' },
    clear: { outfit: 'raider', title: 'The sequel', line: 'Coming soon: product management, ideally in fintech.', skill: ['High performance computing', 'rack'] },
  }, (b) => b
    .g(0, 13).deco('university', 2, 'WRIGHT STATE').ask(9, 'prof', 'Can AI run on a phone, offline?', "Good question. Let's dig in.").s(14, 6, 2, 1)
    .g(16, 26).e('deadline', 20).skill(19, 5, 'On-device AI', 'chip').q(20, 5, { kind: 'momo' }).e('deadline', 24).p(23, 6, 3).s(23, 5, 3)
    .p(28, 6, 2).p(31, 5, 2).s(31, 4, 2)
    .g(34, 45).talk(35, 'friend', 'Library till midnight?', 'Deal. Bring coffee.').h(38, 8).h(39, 7).h(40, 7).skill(40, 3, 'Game systems', 'controller').e('deadline', 43).f('deadline', 46, 5)
    .lift(47, 8, 3, 3, -2, 4).s(48, 5, 4)
    .g(54, 64).e('deadline', 57).skill(57, 5, 'Computer vision', 'eye').spring(60).p(61, 3, 4).s(61, 2, 4).card(63.5, 0.7).e('deadline', 63)
    .p(66, 6, 2).s(66, 5, 2).g(69, 113)),
];

/** Every skill in the game, in story order, with the level it's in. */
export const ALL_SKILLS = LEVELS.flatMap((make, n) => { const l = make(); return [...[...l.items.values()].flatMap((i) => (i.kind === 'skill' ? [{ name: i.name, icon: i.icon, n }] : [])), ...(l.clear.skill ? [{ name: l.clear.skill[0], icon: l.clear.skill[1], n }] : [])]; });
