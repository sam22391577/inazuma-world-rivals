import assert from 'node:assert/strict';
import {boot} from './dom-harness.mjs';
const plain=o=>JSON.parse(JSON.stringify(o));
const index=boot('index.html'),match=boot('match.html');
const expected={verona:['夜翼雙軸','4-2-2-2'],monsoon:['季風飛翼','4-1-2-3'],redlightning:['奔雷壓境','3-2-2-3'],redcopper:['烈星重環','4-1-4-1'],sunseal:['日蝕錯拍','3-4-1-2'],seacompass:['四海定錨','4-2-3-1'],prism:['光譜解析陣','4-3-1-2'],bloom:['森羅花界','3-1-3-3'],blackcrown:['黑冠王座','3-2-3-2']};
const {TEAM_DATA,LineupTools}=index.sandbox;
const models=[
 ['team desktop',1120,560,72,82,false],
 ['team narrow mobile',250,550,58,72,false],
 ['match desktop',1060,342,72,82,true],
 ['match narrow desktop',650,342,62,75,true],
 ['match narrow mobile',250,323,32.5,52,true]
];
for(const [key,[name,shape]] of Object.entries(expected)){
 const team=TEAM_DATA[key],f=team.formations[0];
 assert.equal(team.formations.length,1);assert.equal(f.name,name);assert.equal(f.shape,shape);
 assert.deepEqual(plain(f.lines.map(r=>r.length)),[...shape.split('-').reverse().map(Number),1]);
 assert.ok(LineupTools.validLines(f.lines,team.roster.map(r=>r[0])));assert.equal(f.lines.at(-1)[0],team.roster.find(r=>r[1]==='GK')[0]);
 assert.equal(f.slots.length,11);assert.deepEqual(plain(f.slots.at(-1)),[50,95]);
 assert.ok(new Set(f.slots.map(([x,y])=>x+','+y)).size===11);
 for(const [x,y] of f.slots)assert.ok(f.slots.some(([xx,yy])=>xx===100-x&&yy===y),'asymmetric '+key);
 assert.ok(new Set(f.slots.map(p=>p[1])).size>=5,'depth '+key);
 assert.deepEqual(plain(match.sandbox.TEAM_DATA[key].formations),plain(team.formations));
 // Coordinate-only conservative clearance models, not a browser rendering test.
 for(const [label,w,h,bw,bh,onMatch] of models){
  for(let a=0;a<11;a++)for(let b=a+1;b<11;b++){
   const [x1,y1]=f.slots[a],[x2,y2]=f.slots[b];
   const displayY2=onMatch&&b===10?100:y2;
   assert.ok(Math.abs(x1-x2)*w/100>=bw||Math.abs(y1-displayY2)*h/100>=bh,`${key} ${label}: ${a},${b}`);
  }
 }
 const a=LineupTools.positions(f.lines,'a',f.slots),b=LineupTools.positions(f.lines,'b',f.slots);
 for(let i=0;i<11;i++){assert.equal(a[i].x+b[i].x,100);assert.equal(a[i].y+b[i].y,100);}
}
console.log('PASS: 9 opponent formations, unchanged shapes, symmetry, depth, clearance models, matching data and orientations on both pages.');
