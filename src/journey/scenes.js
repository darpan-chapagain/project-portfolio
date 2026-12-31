// The storyboard's cut-paper scenes, 1600x900. `npm run journey` turns them into public/journey/*.webp.
// This file never ships to visitors. Only the pictures do.
// Every piece is its own sheet: fibre, slightly rough edge, shadow.
let seed=7; const R=()=>(seed=(seed*16807)%2147483647)/2147483647, J=(n)=>(R()-.5)*2*n;
const C={cream:'#f6eedb',kraft:'#c9a477',rust:'#c8603f',must:'#e6b549',moss:'#7f9c5e',pine:'#4c7059',navy:'#2f4562',blue:'#8db9cf',pale:'#cfe2e6',plum:'#7c4d66',pink:'#e8b7a0',ink:'#2a2622',skin:'#c58b60',grey:'#a9a398',white:'#fffaf0',teal:'#5f9d98',dusk:'#5c5c86'};
const cut=(s,d=1)=>`<g filter="url(#cut${d})">${s}</g>`;
const poly=(pts,f,d=1)=>cut(`<polygon points="${pts.map(p=>p.join()).join(' ')}" fill="${f}"/>`,d);
const box=(x,y,w,h,f,d=1,j=2.5)=>poly([[x+J(j),y+J(j)],[x+w+J(j),y+J(j)],[x+w+J(j),y+h+J(j)],[x+J(j),y+h+J(j)]],f,d);
const disc=(x,y,r,f,d=1)=>cut(`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,d);
const path=(p,f,d=1)=>cut(`<path d="${p}" fill="${f}"/>`,d);
const line=(p,f,w,d=1)=>cut(`<path d="${p}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,d);
const pen=(p,f=C.ink,w=4)=>`<path d="${p}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const say=(s,x,y,z,f=C.ink,a='middle')=>`<text x="${x}" y="${y}" font-family="LG" font-size="${z}" fill="${f}" text-anchor="${a}" letter-spacing="1">${s}</text>`;
/** A torn sheet across the scene: white core showing along the rip. ys are heights left to right. */
const torn=(ys,f,rim=11,d=3)=>{const n=ys.length-1,pts=[];for(let i=0;i<n*14;i++){const u=i/14,k=Math.floor(u),t=u-k;pts.push([-40+(u/n)*1680,ys[k]+(ys[k+1]-ys[k])*(t*t*(3-2*t))+J(4)])}pts.push([1640,ys[n]]);const s=(o)=>`M-40 960 ${pts.map(([x,y])=>`L${x} ${y+o+(o?Math.abs(J(7)):0)}`).join(' ')} L1640 960Z`;return cut(`<path d="${s(0)}" fill="${C.white}"/>`,d)+`<g filter="url(#flat)"><path d="${s(rim)}" fill="${f}"/></g>`};
const peak=(x,y,w,h,f)=>{const a=[x-w,y],b=[x,y-h],c=[x+w,y],k=.34,m=[];const l=[x-w*k,y-h*(1-k)],r=[x+w*k,y-h*(1-k)];for(let i=0;i<=6;i++)m.push([r[0]+(l[0]-r[0])*i/6,l[1]+(i%2?26:-6)+J(6)]);return poly([a,b,c],f,2)+poly([b,r,...m,l],C.white,1)};
const cloud=(x,y,k,f=C.white,d=2)=>path(`M${x-90*k} ${y+30*k}a${34*k} ${34*k} 0 0 1 ${14*k} ${-66*k}a${50*k} ${50*k} 0 0 1 ${92*k} ${-22*k}a${42*k} ${42*k} 0 0 1 ${70*k} ${36*k}a${28*k} ${28*k} 0 0 1 ${0} ${52*k}Z`,f,d);
const tree=(x,y,k,f=C.pine)=>box(x-6*k,y-26*k,12*k,28*k,C.kraft,1,1)+[0,1,2].map(i=>poly([[x-(56-i*12)*k,y-(20+i*42)*k],[x,y-(108+i*42)*k],[x+(56-i*12)*k,y-(20+i*42)*k]],i==1?C.moss:f,1)).join('');
const bush=(x,y,r,f=C.moss)=>box(x-5,y-r*.6,10,r*.7,C.kraft,1,1)+disc(x,y-r*1.4,r,f,2);
const flags=(x0,y0,x1,y1,sag,n)=>{const at=(u)=>[x0+(x1-x0)*u,y0+(y1-y0)*u+Math.sin(u*Math.PI)*sag];const cs=[C.navy,C.white,C.rust,C.moss,C.must];let s=pen('M'+Array.from({length:25},(_,i)=>at(i/24).join(' ')).join('L'),C.ink,3);for(let i=0;i<n;i++){const [x,y]=at((i+.5)/n);s+=poly([[x-19,y],[x+19,y],[x+17+J(3),y+46+J(4)],[x-17+J(3),y+46+J(4)]],cs[i%5],1)}return s};
const tick=(x,y,r)=>disc(x,y,r,C.moss,2)+pen(`M${x-r*.45} ${y+r*.05}L${x-r*.1} ${y+r*.4}L${x+r*.5} ${y-r*.35}`,C.white,r*.24);
const starP=(x,y,r,f=C.must)=>poly(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;return[x+Math.cos(a)*q,y+Math.sin(a)*q]}),f,1);
const bubble=(x,y,w,h,t,tx,z=44)=>path(`M${x} ${y}h${w}v${h}H${tx+34}l${-26} 40l${-6} ${-40}H${x}Z`,C.white,2)+t.map((s,i)=>say(s,x+w/2,y+h/2+z*.36+(i-(t.length-1)/2)*z*1.02,z)).join('');
/** A paper person. Feet at (x,y). */
function man(x,y,k,o={}){const {shirt=C.rust,legs=C.navy,hair='fluff',hc=C.ink,skin=C.skin,arms='down',gown,cap,head,pack,glasses,flip,tie}=o;let s='';
 if(pack)s+=path('M-62 -218h34v120h-34a14 14 0 0 1 -12 -14v-90z',C.must,1);
 s+=box(-34,-96,28,86,legs,1,1)+box(6,-96,28,86,legs,1,1)+path('M-42 0v-16h34v16z',C.ink)+path('M4 0v-16h36v16z',C.ink);
 const arm=(d)=>line(d,gown?C.navy:shirt,26,1);
 if(arms==='up')s+=arm('M-44 -196L-84 -262')+disc(-88,-272,14,skin);
 if(arms==='down')s+=arm('M-46 -196L-58 -124')+disc(-59,-112,13,skin);
 s+=gown?path('M-46 -224q46 -20 92 0l26 166q-72 18 -144 0z',C.navy,2)+pen('M0 -226V-52',C.must,5):path('M-48 -222q48 -18 96 0l6 132h-108z',shirt,2);
 if(tie)s+=poly([[-16,-228],[16,-228],[0,-200]],C.white,1)+poly([[-7,-214],[7,-214],[10,-150],[0,-138],[-10,-150]],tie,1);
 s+=box(-13,-246,26,26,skin,1,0)+(hair==='long'?path('M-54 -290q0 -60 54 -60t54 60v76h-108z',hc,1):'')+disc(0,-282,46,skin,2);
 if(hair==='fluff')s+=path('M-52 -276q-22 -20 -6 -44q-4 -30 26 -34q16 -24 44 -12q32 -6 38 24q22 16 6 42q-2 14 -10 22q2 -28 -18 -36q-30 12 -58 0q-18 10 -22 38z',hc,1);
 if(hair==='short')s+=path('M-48 -278q-4 -58 48 -60t48 60q-10 -26 -26 -30q-30 8 -48 0q-16 8 -22 30z',hc,1);
 if(hair==='long')s+=path('M-48 -282q0 -52 48 -54t48 54q-20 -28 -48 -28t-48 28z',hc,1);
 s+=`<circle cx="-14" cy="-276" r="4.6" fill="${C.ink}"/><circle cx="18" cy="-276" r="4.6" fill="${C.ink}"/>`+pen('M-8 -258q10 9 20 0',C.ink,4)+`<circle cx="-26" cy="-262" r="8" fill="${C.rust}" opacity=".35"/><circle cx="30" cy="-262" r="8" fill="${C.rust}" opacity=".35"/>`;
 if(glasses)s+=`<circle cx="-14" cy="-276" r="13" fill="none" stroke="${C.ink}" stroke-width="4"/><circle cx="18" cy="-276" r="13" fill="none" stroke="${C.ink}" stroke-width="4"/>`+pen('M-1 -276h6',C.ink,4);
 if(head)s+=pen('M-50 -282a50 54 0 0 1 100 0',C.must,11)+box(-62,-294,20,36,C.must,1,1)+box(44,-294,20,36,C.must,1,1)+pen('M54 -258q-6 26 -34 22',C.must,6);
 if(cap)s+=box(-40,-338,80,24,C.navy,1,1)+poly([[-78,-344],[0,-374],[78,-344],[0,-316]],C.navy,2)+pen('M0 -346L58 -334V-300',C.must,5);
 if(arms==='up')s+=arm('M44 -196L84 -262')+disc(88,-272,14,skin); if(arms==='down')s+=arm('M46 -196L58 -124')+disc(59,-112,13,skin); if(arms==='point'){const d=flip?-1:1;s+=arm(`M${-46*d} -196L${-58*d} -124`)+disc(-59*d,-112,13,skin)+arm(`M${44*d} -200L${108*d} -226`)+disc(122*d,-232,14,skin)} if(arms==='hold')s+=arm('M-46 -196L-40 -140L-4 -132')+arm('M46 -196L40 -140L10 -132');
 return `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`}
const bank=(x,y,k,f)=>`<g transform="translate(${x} ${y}) scale(${k})">${box(-40,-58,80,58,C.cream,1,1)}${[-26,-6,14].map(q=>box(q,-50,12,44,f,1,.5)).join('')}${poly([[-50,-58],[0,-92],[50,-58]],f,2)}${box(-48,-6,96,10,f,1,.5)}</g>`;
const phone=(x,y,w,h,inner)=>path(`M${x+18} ${y}h${w-36}q18 0 18 18v${h-36}q0 18 -18 18h${36-w}q-18 0 -18 -18v${36-h}q0 -18 18 -18z`,C.ink,3)+box(x+13,y+30,w-26,h-62,C.cream,1,1)+inner;

const S={
islington(){let s=torn([-60,-60],C.pale,0)+disc(1290,190,92,C.must,3)+disc(1290,190,66,'#f3cf70',1);
 s+=peak(180,640,330,350,C.blue)+peak(760,650,380,430,'#a9c8d4')+peak(1420,650,340,360,C.blue)+cloud(330,150,.9)+cloud(1010,130,.7);
 s+=torn([600,570,596,566,590],C.moss)+torn([690,664,684,660,676],C.kraft);
 s+=box(470,372,660,330,C.cream,3)+[510,610,710,870,970,1062].map(x=>box(x,392,34,300,C.white,2,1)).join('')+box(748,500,112,202,C.rust,1)+pen('M804 504V700',C.ink,4)+poly([[430,378],[800,214],[1170,378]],C.rust,3)+box(560,318,480,54,C.cream,2)+say('ISLINGTON COLLEGE',800,362,50)+box(440,692,720,26,C.grey,2);
 s+=flags(-20,60,560,280,60,11)+flags(1040,280,1630,70,60,11);
 s+=box(262,716,20,130,'#8a5333',2)+box(468,716,20,130,'#8a5333',2)+box(240,696,270,26,'#a8683f',2)+box(292,560,166,112,C.ink,2)+box(304,572,142,88,C.pale,1,1)+say('WORK',375,636,54)+box(270,670,210,18,C.grey,2);
 s+=man(1270,850,1.2,{gown:1,cap:1,arms:'up'})+`<g transform="translate(1385 512) rotate(14)">${box(-48,-30,96,56,C.white,2)}${pen('M-30 -12H28M-30 2H16',C.grey,5)}${disc(28,14,11,C.rust)}</g>`;
 s+=man(1010,846,.92,{hair:'long',shirt:C.must,arms:'up'})+man(1480,850,.92,{hair:'short',shirt:C.teal,arms:'up'});
 for(let i=0;i<40;i++)s+=`<g transform="translate(${960+R()*620} ${300+R()*130}) rotate(${R()*180})">${box(-7,-4,14,8,[C.rust,C.must,C.navy,C.white][i%4],1,1)}</g>`;return s},
proshore(){let s=torn([-60,-60],'#bfdcd3',0)+torn([640,628,644,632],C.kraft);
 s+=box(90,90,430,270,C.cream,3)+box(90,90,430,60,C.teal,1)+say('APP RATING',305,137,48,C.white)+say('4.8',305,276,140,C.ink)+[0,1,2,3,4].map(i=>starP(187+i*59,316,26)).join('');
 s+=pen('M1180 0V120M1400 0V96',C.ink,3)+cloud(1290,190,2.1,C.dusk,3)+cloud(1130,250,1,'#77779c',2)+poly([[1240,270],[1310,270],[1282,340],[1326,340],[1216,470],[1246,366],[1206,366]],C.must,3)+poly([[1404,262],[1452,262],[1432,318],[1466,318],[1388,412],[1408,338],[1380,338]],C.must,3);
 s+=`<g transform="rotate(4 1490 520)">${box(1400,450,170,180,C.white,3)}${box(1400,450,170,50,C.rust,1)}${say('DAY',1485,490,42,C.white)}${say('14',1485,606,104)}</g>`;
 s+=man(800,900,1.62,{shirt:C.pine,head:1,arms:'hold'});
 s+=box(400,664,800,46,'#a8683f',3)+box(440,708,44,200,'#8a5333',2)+box(1116,708,44,200,'#8a5333',2);
 s+=box(880,520,230,140,C.ink,3)+box(894,534,202,112,'#8fd0c4',1,1)+pen('M918 566h90M918 592h140M918 618h60',C.ink,7)+box(854,652,282,16,C.grey,2)+box(470,606,54,58,C.rust,2)+pen('M524 620q26 14 0 30',C.rust,9);
 s+=bubble(556,120,240,130,['MY STOCK','IS WRONG!'],700)+bubble(886,196,190,104,['THANK YOU!'],930,42);
 s+=man(230,862,1.05,{shirt:C.must,arms:'up',hair:'short'})+man(1370,872,1.05,{shirt:C.plum,hair:'long',flip:1});
 s+=`<g transform="rotate(-4 620 640)">${box(560,596,160,66,C.must,2)}${say('45 MIN',640,646,50)}</g>`;return s},
f1soft(){let s=torn([-60,-60],'#f3dda6',0)+disc(1390,150,76,C.rust,2);
 [[40,250,'#dcbf82'],[190,330,'#cfae6d'],[330,220,'#dcbf82'],[1130,300,'#cfae6d'],[1290,230,'#dcbf82'],[1430,340,'#cfae6d']].forEach(([x,h,f])=>{s+=box(x,640-h,130,h+60,f,2);for(let a=0;a<3;a++)for(let b=0;b<h/50-1;b++)if(R()>.3)s+=`<rect x="${x+18+a*36}" y="${662-h+b*48}" width="20" height="26" fill="${C.cream}" opacity=".85"/>`});
 s+=torn([640,622,640,626],C.must)+torn([770,756,772,760],'#b98a5c');
 const cs=[C.navy,C.rust,C.pine,C.plum];s+=pen('M500 160Q800 216 1130 160M500 268Q800 324 1130 268',C.ink,3);
 for(let i=0;i<16;i++){const r=Math.floor(i/8),c=i%8;s+=bank(492+c*90,236+r*108+Math.sin((c+.5)/8*Math.PI)*24,.82,cs[(i+r)%4])}
 s+=box(600,30,420,80,C.navy,3)+say('16 BANKS, ONE BACKLOG',810,88,58,C.white);
 s+=man(800,874,1.08,{shirt:C.white,tie:C.rust,legs:C.ink,arms:'point'})+man(590,868,.92,{shirt:C.grey,tie:C.navy,hair:'short',hc:'#8d877c',glasses:1})+man(1010,872,.92,{shirt:C.teal,hair:'long',flip:1});
 const cab=(x,f)=>[0,1,2].map(i=>box(x,560+i*90,200,88,f,2)+box(x+66,592+i*90,68,16,C.cream,1,1)).join('');s+=cab(110,C.grey)+cab(1300,C.moss)+tick(1500,560,40)+say('OLD',210,546,60)+say('NEW',1390,546,60);
 for(let i=0;i<7;i++){const u=(i+.5)/7;s+=`<g transform="translate(${330+u*940} ${590-Math.sin(u*Math.PI)*150}) rotate(${-24+u*48})">${box(-24,-30,48,60,C.white,2)}${pen('M-13 -12h26M-13 2h26M-13 16h14',C.grey,4)}</g>`}
 return s},
amnil(){let s=torn([-60,-60],C.blue,0)+torn([690,680,694,684],'#7d9cb5');
 let pts=[[-40,-40],[690,-40]];for(let i=0;i<=22;i++)pts.push([690+Math.sin(i*.9)*16+J(9)-i*2,i*44-20]);pts.push([-40,960]);
 s+=cut(`<polygon points="${pts.map(([x,y],i)=>[x+(i>0&&i<pts.length-1?14:0),y].join()).join(' ')}" fill="${C.white}"/>`,3)+`<g filter="url(#flat)"><polygon points="${pts.map(p=>p.join()).join(' ')}" fill="#bdb7a9"/></g>`+box(-30,690,670,240,'#9b9484',2);
 s+=say('3 DAYS',330,190,170,C.rust)+man(110,640,.86,{shirt:C.ink,tie:C.must,hair:'short'})+box(20,540,190,180,'#857d6d',3)+box(6,522,218,28,C.kraft,2)+bank(115,690,1.1,C.navy);
 s+=man(320,846,1.02,{shirt:C.plum,hair:'long',flip:1})+man(452,858,1.02,{shirt:C.teal,hair:'short',flip:1,glasses:1})+man(584,846,1.02,{shirt:C.must,hair:'short',hc:'#8d877c',flip:1});
 s+=say('UNDER 1 HOUR',1150,190,140,C.white)+say('UNDER 1 HOUR',1146,185,140,C.navy);
 s+=phone(800,250,270,520,box(850,320,170,100,C.pale,2)+disc(892,362,24,C.skin)+pen('M932 350h64M932 374h44',C.ink,7)+tick(935,520,62)+pen('M870 622h130M890 648h90',C.grey,9));
 s+=man(1210,872,1.5,{shirt:C.ink,tie:C.must,legs:C.ink,arms:'point',flip:1});
 s+=man(1390,866,.98,{shirt:C.moss,hair:'long',arms:'up'})+man(1520,872,.98,{shirt:C.rust,hair:'short',arms:'up'});
 s+=pen('M1300 262Q1470 330 1640 262',C.ink,3);[0,1,2,3].forEach(i=>{const u=(i+.5)/4,x=1300+u*330,y=262+Math.sin(u*Math.PI)*42;s+=`<g transform="translate(${x} ${y}) rotate(${J(5)})">${box(-32,0,64,78,C.white,2)}${pen('M-18 24h36M-18 40h24',C.grey,5)}${disc(14,60,8,C.moss)}</g>`});return s},
flight(){let s=torn([-60,-60],'#7fb0ce',0)+disc(800,170,100,C.must,3)+disc(800,170,74,'#f3cf70',1)+cloud(500,130,.9)+cloud(1220,200,.9);
 s+=peak(80,720,300,430,'#6f93ad')+peak(400,730,340,520,C.blue)+peak(700,740,250,330,'#6f93ad');
 s+=torn([760,640,700,690,650,560,600],'#9db873')+torn([780,720,760,740,700,650,690],C.moss)+torn([860,800,830,820,790,770,800],C.must);
 s+=box(1230,470,170,170,C.rust,3)+poly([[1210,474],[1240,400],[1390,400],[1420,474]],'#7d3a29',3)+box(1288,550,54,90,C.cream,1)+box(1440,430,70,210,C.grey,2)+disc(1475,430,36,C.grey,1)+bush(1120,700,40)+bush(1560,680,48,C.pine);
 // the stupa he leaves behind
 s+=path('M90 800a120 110 0 0 1 240 0z',C.white,3)+box(168,646,84,50,C.must,2)+poly([[176,648],[210,540],[244,648]],C.must,2)+pen('M186 668q9 -8 18 0M216 668q9 -8 18 0',C.navy,5)+box(70,796,280,34,C.cream,2)+flags(210,545,560,800,40,8);
 s+=`<path d="M330 610C480 380 620 520 760 400" fill="none" stroke="${C.white}" stroke-width="8" stroke-dasharray="4 26" stroke-linecap="round"/>`;
 s+=`<g transform="translate(900 330) rotate(-8) scale(1.45)">${poly([[-150,30],[170,-30],[-40,70]],'#ded5c0',3)}${poly([[-150,-40],[170,-30],[-70,26]],C.white,3)}${poly([[-70,26],[170,-30],[-40,70],[-56,98]],C.cream,2)}</g>`;
 s+=man(1000,872,1.12,{shirt:C.must,pack:1,arms:'down'})+box(1080,790,88,76,C.rust,3)+pen('M1106 790v-22h36v22',C.ink,8)+box(1080,816,88,10,C.cream,1,1)+`<g transform="rotate(-3 1240 820)">${box(1250,750,190,70,C.pine,3)}${say('OHIO',1345,804,64,C.white)}${box(1336,820,18,90,C.kraft,1)}</g>`;return s},
'wright-state'(){let s=torn([-60,-60],'#b9d6e3',0)+torn([560,500,560,520,570],'#dcebef')+[60,210,1330,1480,1580].map((x,i)=>tree(x,660+i%2*20,1.25)).join('');
 s+=box(430,350,660,330,'#c9825f',3);for(let i=0;i<34;i++)s+=`<rect x="${445+R()*600}" y="${365+R()*290}" width="34" height="11" fill="#b06b4b" opacity=".6"/>`;
 s+=box(680,190,160,170,'#c9825f',3)+poly([[660,196],[760,100],[860,196]],C.navy,3)+disc(760,268,42,C.white,2)+pen('M760 268V242M760 268h18',C.ink,6)+[470,570,900,1000].map(x=>path(`M${x} 560v-90a30 30 0 0 1 60 0v90z`,C.pale,1)).join('')+box(710,520,100,164,C.navy,2)+box(560,390,400,64,C.must,2)+say('WRIGHT STATE',760,440,60);
 s+=torn([690,664,690,672,684],C.white,0)+torn([790,776,800,780,796],'#e6eff2',0);
 // the Wright brothers' biplane, on strings
 s+=pen('M230 0V150M330 0V146',C.ink,3)+`<g transform="translate(280 200) rotate(-6)">${box(-150,-54,300,24,C.cream,3)}${box(-150,30,300,24,C.cream,3)}${[-120,-50,40,110].map(x=>pen(`M${x} -34L${x+8} 34`,C.ink,5)).join('')}${box(-50,-8,220,18,C.kraft,2)}${box(150,-40,16,76,C.rust,2)}${disc(-60,0,12,C.ink)}</g>`;
 s+=man(480,868,1,{shirt:C.teal,hair:'short'})+man(670,880,1.2,{shirt:C.pine,pack:1,arms:'point'})+man(1240,866,1.12,{shirt:C.white,tie:C.plum,hair:'short',hc:'#8d877c',glasses:1,flip:1});
 s+=`<g transform="rotate(5 960 700)">${phone(870,510,190,350,box(895,556,140,46,C.must,1)+say('LOGGED',965,594,40)+box(915,640,100,100,C.navy,2)+say('AI',965,716,74,C.must)+say('OFFLINE',965,800,38))}</g>`;
 s+=box(1370,560,180,120,C.ink,3)+box(1382,572,156,96,'#24413f',1,1)+pen('M1404 640L1430 596L1470 620L1512 588L1520 650L1462 656Z',C.must,5)+[[1404,640],[1430,596],[1470,620],[1512,588],[1520,650],[1462,656]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${C.white}"/>`).join('')+box(1440,680,40,70,C.grey,1);
 for(let i=0;i<46;i++)s+=disc(R()*1600,R()*330,4+R()*6,C.white,1);return s},
next(){let s=torn([-60,-60],'#bcd9e4',0)+disc(300,170,92,C.must,3)+disc(300,170,66,'#f3cf70',1)+cloud(560,120,.9)+cloud(1480,130,.8);
 s+=peak(90,700,300,300,'#8fb3c8')+peak(520,710,320,360,C.blue)+peak(1520,700,330,330,'#8fb3c8');
 s+=torn([600,640,610,650,620,600],'#9db873')+torn([700,680,710,690,712,690],C.moss);
 s+=path('M560 960C700 860 900 800 960 700C980 670 940 650 900 640L960 634C1040 650 1080 676 1064 716C1040 800 1010 880 1060 960Z','#e3c79c',1);
 s+=bush(150,740,44,C.pine)+bush(1500,750,50,C.pine)+bush(1400,770,34)+tree(60,800,1.1)+torn([850,836,852,840,856,842],C.must);
 const arrow=(x,y,w,h,f,dir,t,z,tf=C.white)=>{const p=h*.5;const pts=dir>0?[[x,y+J(4)],[x+w-p,y+J(4)],[x+w,y+h/2],[x+w-p,y+h+J(4)],[x,y+h+J(4)]]:[[x+p,y+J(4)],[x+w,y+J(4)],[x+w,y+h+J(4)],[x+p,y+h+J(4)],[x,y+h/2]];return poly(pts,f,3)+say(t,x+w/2+(dir>0?-p*.3:p*.3),y+h/2+z*.37,z,tf)};
 s+=box(1016,96,34,800,'#8a5333',3)+box(1006,82,54,24,'#a8683f',1);
 s+=arrow(720,330,290,92,C.navy,-1,'DATA',66)+arrow(1056,330,290,92,C.rust,1,'AI',66)+arrow(700,440,310,92,C.pine,-1,'SUPPORT',66)+arrow(1056,440,320,92,C.plum,1,'SOFTWARE',66)+arrow(730,550,280,92,C.teal,-1,'SALES',66)+arrow(1056,550,330,92,C.dusk,1,'MARKETING',66);
 s+=`<g transform="rotate(-1.5 1033 220)">${arrow(664,130,770,170,C.must,1,'PRODUCT MANAGER',116,C.ink)}</g>`+[[1033,216],[1033,376],[1033,486],[1033,596]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${C.ink}"/>`).slice(1).join('');
 s+=man(420,884,1.62,{shirt:C.pine,pack:1,arms:'point'})+box(196,772,118,100,C.rust,3)+pen('M230 772v-28h50v28',C.ink,9)+box(196,806,118,12,C.cream,1,1);
 return s}};
const filt=(id,dy,blur,op,disp)=>`<filter id="${id}" x="-15%" y="-15%" width="130%" height="135%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${disp}" result="g"/><feTurbulence type="fractalNoise" baseFrequency=".7 .5" numOctaves="4" seed="9" result="t"/><feDiffuseLighting in="t" lighting-color="#fff" surfaceScale=".8" result="l"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting><feComposite in="l" in2="g" operator="in" result="lt"/><feBlend in="g" in2="lt" mode="multiply" result="pp"/><feComponentTransfer in="pp" result="pq"><feFuncR type="linear" slope="1.16"/><feFuncG type="linear" slope="1.16"/><feFuncB type="linear" slope="1.16"/></feComponentTransfer>${op?`<feDropShadow in="g" dx="${dy*.5}" dy="${dy}" stdDeviation="${blur}" flood-color="#2a1c10" flood-opacity="${op}" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="pq"/></feMerge>`:''}</filter>`;
window.scene=(n)=>{seed=(n==='wright-state'?6:n.length)*977+11;return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" color-interpolation-filters="sRGB"><defs>${filt('flat',0,0,0,5)}${filt('cut1',3,2.2,.38,3)}${filt('cut2',6,5,.42,4)}${filt('cut3',11,10,.45,5)}</defs>${S[n]()}</svg>`};
window.names=Object.keys(S);
