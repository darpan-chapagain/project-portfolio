/** Clips play only while they're on screen, and never on their own with reduced motion. */
export function playClips() {
  const clips = document.querySelectorAll<HTMLVideoElement>('[data-clip]');
  if (!clips.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
  }), { threshold: 0.4 });
  clips.forEach((v) => io.observe(v));
}

/** File name and copy button on every code block. */
export function dressCode() {
  document.querySelectorAll<HTMLElement>('.prose pre:not(.code pre)').forEach((pre) => {
    const box = document.createElement('div');
    const bar = document.createElement('div');
    const name = document.createElement('span');
    const btn = document.createElement('button');
    box.className = 'code';
    bar.className = 'code-bar';
    name.textContent = pre.dataset.title ?? '';
    btn.type = 'button';
    btn.textContent = 'Copy';
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(pre.innerText); btn.textContent = 'Copied'; } catch { btn.textContent = "Couldn't copy"; }
      setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
    });
    pre.replaceWith(box);
    bar.append(name, btn);
    box.append(bar, pre);
  });
}
