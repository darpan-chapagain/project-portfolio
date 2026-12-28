// Markdown extras for posts.
// 1. ![What it shows](/media/clip.mp4 "Caption") becomes a looping clip. GIFs and pictures get a frame and caption too.
//    Files go in public/media/. The path has to start with a slash.
// 2. ```ts title="shelf.ts" puts a file name on a code block.
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export const isVideo = (src) => /\.(mp4|webm)$/i.test(src);

export function mediaHtml({ src, alt, caption }) {
  const media = isVideo(src)
    ? `<video src="${esc(src)}" aria-label="${esc(alt)}" data-clip muted loop playsinline controls preload="metadata"></video>`
    : `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
  return `<figure class="clip">${media}${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;
}

export const mediaPlugin = {
  name: 'post-media',
  paragraph(node, ctx) {
    const [img, ...rest] = node.children;
    if (rest.length || img?.type !== 'image' || !img.url.startsWith('/')) return;
    ctx.replaceNode(node, { type: 'html', value: mediaHtml({ src: img.url, alt: img.alt, caption: img.title }) });
  },
};

export const codeTitle = {
  name: 'code-title',
  pre(node) {
    const title = /title="([^"]+)"/.exec(this.options.meta?.__raw ?? '')?.[1];
    if (title) node.properties['data-title'] = title;
  },
};
