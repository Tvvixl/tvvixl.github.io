const $=id=>document.getElementById(id),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
2
// ---------- constants ----------
3
const L=36,W=19,HX=16.4,RIM=5.8,RIMR=1.0,BR=0.5,ARC=9,G=26;
4
const THEMES={
5


 classic:{b:'BLUE',r:'RED',bc:0x2563eb,bs:0x1e3a8a,rc:0xdc2626,rs:0x7f1d1d,bt:'#60a5fa',rt:'#f87171'},
6
 cyber:{b:'CYAN',r:'PINK',bc:0x06b6d4,bs:0x164e63,rc:0xec4899,rs:0x831843,bt:'#22d3ee',rt:'#f472b6'},
7
 gold:{b:'GOLD',r:'GREEN',bc:0xeab308,bs:0x6d28d9,rc:0x16a34a,rs:0xf1f5f9,bt:'#fde047',rt:'#4ade80'}
8
};
9
const SKILLS={
10
 crossover:{n:'Crossover',t:'d',c:1,d:'Fast sideways cut that can freeze defenders.',m:{f:2,r:15,s:.5,rg:3}},
11
 hesi:{n:'Hesitation',t:'d',c:1,d:'Pause, then burst forward.',m:{f:14,r:0,s:.5,rg:3.2}},
12
 spin:{n:'Spin Move',t:'d',c:2,req:'crossover',d:'Spin past your defender.',m:{f:12,r:6,s:.6,rg:2.8,spin:1}},
13
 stepback:{n:'Step-Back',t:'d',c:2,req:'hesi',d:'Dash back for an open look (+ shot chance).',m:{f:-11,r:0,s:.2,rg:2.5,open:1}},
14
 behind:{n:'Behind the Back',t:'d',c:3,req:'spin',d:'Huge cut with a high ankle-break chance.',m:{f:4,r:18,s:.75,rg:3.2}},
15
 acc1:{n:'Accuracy I',t:'a',c:1,d:'+4% on all shots.'},acc2:{n:'Accuracy II',t:'a',c:2,req:'acc1',d:'+4% on all shots.'},acc3:{n:'Accuracy III',t:'a',c:3,req:'acc2',d:'+5% on all shots.'},
16
 deep1:{n:'Deep Range I',t:'a',c:2,req:'acc1',d:'+8% beyond the arc.'},deep2:{n:'Deep Range II',t:'a',c:3,req:'deep1',d:'+8% more beyond the arc.'},
17
 lay1:{n:'Layup',t:'l',c:1,d:'+10% near the rim.'},lay2:{n:'Finger Roll',t:'l',c:2,req:'lay1',d:'+8% near the rim.'},lay3:{n:'Euro Layup',t:'l',c:3,req:'lay2',d:'+7% near the rim.'}
18
};
19
const SKINS=[0xfacc15,0xf5c9a0,0xd9a066,0x8d5a2b,0x5b3a1e],SKINH=['#facc15','#f5c9a0','#d9a066','#8d5a2b','#5b3a1e'];
20
