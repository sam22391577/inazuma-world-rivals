import assert from 'node:assert/strict';
import {boot} from './dom-harness.mjs';
const plain=value=>JSON.parse(JSON.stringify(value));
const index=boot('index.html'), match=boot('match.html');
const {TEAM_DATA,LineupTools}=index.sandbox;
const team=TEAM_DATA.orangetide;
const names=team.roster.map(r=>r[0]);
const expected=[
  ['無界輪轉','3-4-3',[3,4,3,1]],
  ['橙潮五鋒','2-3-5',[5,3,2,1]],
  ['全域壓襲','3-2-5',[5,2,3,1]],
  ['橙環回收','4-4-2',[2,4,4,1]],
  ['零界守網','5-3-2',[2,3,5,1]]
];
assert.equal(team.formations.length,expected.length);
for(const [i,f] of team.formations.entries()){
  const [name,shape,counts]=expected[i];
  assert.equal(f.name,name);assert.equal(f.shape,shape);assert.deepEqual(plain(f.lines.map(r=>r.length)),counts);
  assert.ok(LineupTools.validLines(f.lines,names));
  assert.equal(f.lines.at(-1)[0],names[0]);
  assert.equal(f.slots.length,11);
  assert.equal(new Set(f.slots.map(p=>p.join(','))).size,11);
  assert.deepEqual(plain(f.slots.at(-1)),[50,95]);
  assert.ok(f.slots.slice(0,-1).every(([x,y])=>x>=12&&x<=88&&y>=6&&y<=83));
  assert.ok(new Set(f.slots.map(p=>p[1])).size>=5);
  for(const [x,y] of f.slots)assert.ok(f.slots.some(([otherX,otherY])=>otherX===100-x&&otherY===y),'No mirrored slot in '+name+' '+x+' '+y);
  assert.deepEqual(plain(match.sandbox.TEAM_DATA.orangetide.formations[i]),plain(f));
  if(f.previousLines){
    assert.deepEqual(plain(LineupTools.reconcile(f.previousLines,team.roster,f)),plain(f.lines));
    const custom=plain(f.previousLines),temp=custom[0][0];custom[0][0]=custom[1][0];custom[1][0]=temp;
    assert.deepEqual(plain(LineupTools.reconcile(custom,team.roster,f)),custom);
  }
  const a=LineupTools.positions(f.lines,'a',f.slots),b=LineupTools.positions(f.lines,'b',f.slots);
  for(let j=0;j<11;j++){assert.equal(a[j].x+b[j].x,100);assert.equal(a[j].y+b[j].y,100);assert.equal(a[j].name,b[j].name);}
}
console.log('PASS: all five symmetric formations, valid players, preserved custom lineup migration, both pages and both match orientations.');
