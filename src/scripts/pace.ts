/** The networks move on low-end devices too. This watches the first 45 frames there, and calls `slow` if the device can't draw about 15 a second. */
export function pace(slow: () => void): (now: number) => void {
  if (!document.documentElement.classList.contains('lite')) return () => {};
  let n = 0, sum = 0, last = 0;
  return (now) => {
    if (n < 0) return;
    const dt = now - last; last = now;
    if (dt > 500) return; // the first frame, or back from a rest
    sum += dt; if (++n === 45) { n = -1; if (sum / 45 > 66) slow(); }
  };
}
