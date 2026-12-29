import { readFileSync, writeFileSync } from 'node:fs'; import { createRequire } from 'node:module';
const R='/home/claude/project-portfolio/', { buildSync } = createRequire(R)('esbuild'), D='/home/claude/runpage/', nm=R+'node_modules/@fontsource/';
const js=buildSync({entryPoints:[R+'src/run/main.ts'],bundle:true,write:false,format:'iife',target:'es2021'}).outputFiles[0].text;
const face=(f,w,p)=>`@font-face{font-family:'${f}';font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${readFileSync(nm+p).toString('base64')}) format('woff2')}`;
const fonts=[face('Kalam',400,'kalam/files/kalam-latin-400-normal.woff2'),face('Kalam',700,'kalam/files/kalam-latin-700-normal.woff2'),face('League Gothic',400,'league-gothic/files/league-gothic-latin-400-normal.woff2')].join('\n');
const css=readFileSync(D+'style.css','utf8').replaceAll('HAND',"Kalam,'Comic Sans MS',cursive").replaceAll('DISPLAY',"'League Gothic',Impact,sans-serif").replaceAll('PADTOP','12px').replaceAll('FREE','90px');
const body=readFileSync(D+'body.html','utf8').replace('LINK_WORK','https://darpan-chapagain.com.np/work/');
writeFileSync(D+'index.html',`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Journey platformer</title>
<meta name="claude:search" content="A pixel-art platform game in six short levels, from Kathmandu rooftops to a snowy campus in Ohio. The player runs, jumps on enemies, bumps blocks for stars and skills, rides lifts, fights five bosses and flies a plane. A side-scrolling, Mario-style portfolio game for keyboard, mouse or phone.">
<style>${fonts}
:root{color-scheme:light;--ink:#ece5d5;--ink-2:#e2dac8;--paper:#1c1915;--paper-rgb:28 25 21;--chalk-2:#7d7668;--card:#fbf8f0}
:root[data-theme=dark]{color-scheme:dark;--ink:#15130f;--ink-2:#1f1c17;--paper:#e8e1d1;--paper-rgb:232 225 209;--chalk-2:#9d968a;--card:#e8e1d1}
*{box-sizing:border-box;min-width:0}body{margin:0;min-height:100svh;background:var(--ink);display:grid;align-content:center}
${css}</style></head><body>
${body}
<script>
${js.replaceAll('</script','<\\/script')}
</script></body></html>`);
