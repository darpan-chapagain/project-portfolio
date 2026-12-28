// Draws the picture that shows when a page is shared on LinkedIn, WhatsApp and so on. Runs at build time only.
// satori lays out the card, sharp turns it into a PNG. Same paper, type and doodles as the site.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { doodles } from './doodles';

export type Card = {
  /** Small handwritten line above the title. */
  over: string;
  title: string;
  sub?: string;
  rating?: number;
  art:
    | { type: 'photo' }
    | { type: 'paper'; doodle: string }
    | { type: 'book'; title: string; author: string; doodle: string; bg: string; ink: string; cover?: string }
    | { type: 'notebook'; title: string; doodle: string; bg: string; ink: string };
};

const root = process.cwd();
const font = (path: string) => readFile(join(root, 'node_modules/@fontsource', path));
let fonts: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
const loadFonts = () => (fonts ??= Promise.all([
  font('league-gothic/files/league-gothic-latin-400-normal.woff'),
  font('literata/files/literata-latin-400-normal.woff'),
  font('kalam/files/kalam-latin-400-normal.woff'),
]).then(([a, b, c]) => [{ name: 'Gothic', data: a }, { name: 'Literata', data: b }, { name: 'Kalam', data: c }]));

type Node = { type: string; props: Record<string, unknown> };
const h = (style: Record<string, unknown>, ...children: (Node | string | null)[]): Node =>
  ({ type: 'div', props: { style: { display: 'flex', boxSizing: 'border-box', ...style }, children: children.filter((c) => c !== null) } });
const img = (src: string, width: number, height: number, style = {}): Node => ({ type: 'img', props: { src, width, height, style } });
const svgUrl = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

function doodle(name: string, color: string, width: number, maxHeight = width): Node {
  const a = doodles[name] ?? doodles.star;
  const [, , vw, vh] = a.vb.split(' ').map(Number);
  const w = Math.min(width, (maxHeight * vw) / vh);
  const line = (1.9 * vw) / w * (w / 150);
  // The site styles .fill and .thin in CSS; here they have to be attributes.
  const d = a.d.replaceAll('class="fill"', `fill="${color}"`).replaceAll('class="thin"', `stroke-width="${line * 0.6}" opacity="0.8"`);
  return img(svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${a.vb}" width="${w}" height="${(w * vh) / vw}" fill="none" stroke="${color}" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`), w, (w * vh) / vw);
}
function star(fill: number): Node {
  const p = 'M12 2.6 L14.9 8.9 L21.7 9.6 L16.6 14.2 L18.1 21 L12 17.4 L5.8 21.1 L7.3 14.3 L2.3 9.7 L9.2 8.8 Z';
  return img(svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="44" height="44"><clipPath id="c"><rect width="${24 * fill}" height="24"/></clipPath><path d="${p}" fill="#8a6b0f" clip-path="url(#c)"/><path d="${p}" fill="none" stroke="#8a6b0f" stroke-width="1.5" stroke-linejoin="round"/></svg>`), 44, 44);
}
const shadow = '0 22px 34px rgba(70,52,20,0.35)';
const fit = (title: string, box: number, max: number) =>
  Math.min(max, (box * 2.25) / Math.max(...title.split(/\s+/).map((w) => w.length)), (box * 1.08) / Math.sqrt(title.length));

async function picture(art: Card['art']): Promise<Node> {
  if (art.type === 'photo') {
    const jpg = await sharp(join(root, 'public/me/chicago.webp')).resize(640, 800, { fit: 'cover' }).jpeg({ quality: 88 }).toBuffer();
    return h({ flexDirection: 'column', background: '#fbf8f0', padding: 16, paddingBottom: 10, transform: 'rotate(4deg)', boxShadow: shadow },
      img(`data:image/jpeg;base64,${jpg.toString('base64')}`, 320, 400),
      h({ justifyContent: 'center', fontFamily: 'Kalam', fontSize: 28, paddingTop: 6 }, 'Chicago'));
  }
  if (art.type === 'paper') {
    return h({ width: 350, height: 350, alignItems: 'center', justifyContent: 'center', background: '#fbf8f0', transform: 'rotate(3deg)', boxShadow: shadow }, doodle(art.doodle, '#1c1915', 250));
  }
  if (art.type === 'book') {
    if (art.cover) {
      const { data, info } = await sharp(art.cover).resize(330, 470, { fit: 'inside' }).jpeg({ quality: 88 }).toBuffer({ resolveWithObject: true });
      return h({ transform: 'rotate(3deg)', boxShadow: `7px 6px 0 #e6dcc3, ${shadow}` }, img(`data:image/jpeg;base64,${data.toString('base64')}`, info.width, info.height));
    }
    return h({ width: 312, height: 468, flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start', padding: '30px 24px 24px 42px', background: art.bg, color: art.ink, borderLeft: '10px solid rgba(0,0,0,0.25)', transform: 'rotate(3deg)', boxShadow: `7px 6px 0 #e6dcc3, ${shadow}` },
      h({ fontFamily: 'Gothic', fontSize: fit(art.title, 270, 80), lineHeight: 0.95, textTransform: 'uppercase' }, art.title),
      h({ width: '100%', justifyContent: 'center' }, doodle(art.doodle, art.ink, 150)),
      h({ fontFamily: 'Kalam', fontSize: 26, lineHeight: 1.15 }, art.author));
  }
  return h({ width: 336, height: 448, flexDirection: 'column', justifyContent: 'space-between', padding: '34px 28px 44px 30px', background: art.bg, borderLeft: '30px solid rgba(0,0,0,0.28)', borderRadius: '4px 16px 16px 4px', transform: 'rotate(3deg)', boxShadow: `7px 6px 0 #f4ecd9, ${shadow}` },
    h({ background: '#fbf8f0', color: '#1c1915', padding: '16px 16px 12px', fontFamily: 'Gothic', fontSize: fit(art.title, 236, 60), lineHeight: 0.98, textTransform: 'uppercase' }, art.title),
    h({ width: '100%', justifyContent: 'center' }, doodle(art.doodle, art.ink, 150)));
}

export async function drawCard(card: Card): Promise<Uint8Array> {
  const size = fit(card.title, 640, 124);
  const sub = card.sub && card.sub.length > 130 ? `${card.sub.slice(0, 127).replace(/\s+\S*$/, '')}...` : card.sub;
  const node = h({ width: 1200, height: 630, background: '#ece5d5', color: '#1c1915', padding: '54px 70px 50px 70px', justifyContent: 'space-between', alignItems: 'center' },
    h({ width: 640, height: '100%', flexDirection: 'column', justifyContent: 'space-between' },
      h({ fontFamily: 'Kalam', fontSize: 32, color: '#5b5549' }, card.over),
      h({ flexDirection: 'column' },
        h({ fontFamily: 'Gothic', fontSize: size, lineHeight: 0.94, textTransform: 'uppercase' }, card.title),
        card.rating ? h({ marginTop: 20 }, ...[0, 1, 2, 3, 4].map((i) => star(Math.min(1, Math.max(0, card.rating! - i))))) : null,
        sub ? h({ marginTop: 22, fontFamily: 'Literata', fontSize: 29, lineHeight: 1.4, color: '#2f2b24' }, sub) : null),
      h({ fontFamily: 'Kalam', fontSize: 28 }, 'darpan-chapagain.com.np')),
    h({ width: 380, justifyContent: 'center' }, await picture(card.art)));
  const svg = await satori(node as unknown as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts: await loadFonts() });
  return new Uint8Array(await sharp(Buffer.from(svg)).png({ palette: true, quality: 90 }).toBuffer());
}
