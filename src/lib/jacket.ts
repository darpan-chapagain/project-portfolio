// Book jacket colours, shared by the drawn covers and the spines on the shelf.
const jackets = {
  rust: ['#9a452c', '#fbf4e4'],
  moss: ['#4d5c39', '#fbf4e4'],
  indigo: ['#33455f', '#fbf4e4'],
  plum: ['#65394a', '#fbf4e4'],
  mustard: ['#d3a63a', '#231c0c'],
} as const;
export type Jacket = keyof typeof jackets;

export const jacketColours = (j: Jacket) => jackets[j];

/** A steady number from a title, so a book always looks the same. */
export const seed = (s: string) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);

/** The colour a title gets when the review doesn't name one. Skips `not`, so neighbours on the shelf differ. */
export function pickJacket(title: string, not?: Jacket): Jacket {
  const names = Object.keys(jackets) as Jacket[];
  const n = seed(title) % names.length;
  return names[n] === not ? names[(n + 1) % names.length] : names[n];
}

export function jacketStyle(title: string, jacket?: Jacket) {
  const [bg, type] = jackets[jacket ?? pickJacket(title)];
  return `--jacket:${bg};--type:${type}`;
}
