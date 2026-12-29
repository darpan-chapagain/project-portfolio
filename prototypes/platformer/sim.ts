import { World, noKeys } from './project-portfolio/src/run/world';
import { LEVELS } from './project-portfolio/src/run/levels';
for (const thrower of [false, true]) for (let n = 0; n < LEVELS.length; n++) {
  const w = new World(); w.thrower = thrower; w.load(n); let s = 0, far = 0, stuck = 0, log = '';
  let bossT = 0, runT = 0;
  while (s < 120 && w.n === n && w.mode !== 'end') { w.step(1 / 120, w.bot()); s += 1 / 120; if (w.bossOn) bossT += 1/120; if (w.p.x > far + 1) { far = w.p.x; stuck = 0; } else if (w.mode === 'run' && !w.bossOn) stuck += 1 / 120; if (stuck > 14) { log = ` STUCK x=${(w.p.x / 16).toFixed(1)} y=${(w.p.y/16).toFixed(1)}`; break; } }
  console.log(thrower ? 'planes' : 'stomps', LEVELS[n]().id, 'time', s.toFixed(1), 'boss', bossT.toFixed(1), 'hurts', w.hurts, 'falls', w.falls, 'stars', w.stars, 'skills', w.skills.length, 'banks', w.banks, w.n > n || w.mode === 'end' ? 'CLEARED' : 'NOT ' + w.mode + (w.boss ? ' hp' + w.boss.hp : ''), log);
}
