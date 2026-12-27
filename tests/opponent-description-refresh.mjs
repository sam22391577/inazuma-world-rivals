import assert from 'node:assert/strict';
import vm from 'node:vm';
import {boot,read} from './dom-harness.mjs';

const readAsset=name=>read('dist/assets/'+name+'.js');
const script=readAsset('opponent-description-refresh');
const literal=script.slice(script.indexOf('const revisions=')+'const revisions='.length,script.indexOf(';\n  for (const [key, revision]'));
const revisions=JSON.parse(literal);
const keys=['verona','monsoon','redlightning','redcopper','sunseal','seacompass','prism','bloom','blackcrown','orangetide'];
assert.deepEqual(Object.keys(revisions),keys);
assert.equal(Object.values(revisions).reduce((n,t)=>n+t.solo.length,0),258);
assert.equal(Object.values(revisions).reduce((n,t)=>n+t.combos.length,0),74);
const plain=x=>JSON.parse(JSON.stringify(x));
const snapshot=data=>plain(Object.fromEntries(Reflect.ownKeys(data).map(k=>[k,Object.fromEntries(Reflect.ownKeys(data[k]).map(p=>[p,data[k][p]]))])));
const sandbox={TEAM_DATA:{world:{roster:[],combos:[],tactics:[],marker:'world'},rival:{roster:[],combos:[],tactics:[],marker:'rival'}},console};
sandbox.window=sandbox;
vm.createContext(sandbox);
for(const name of ['latest-opponent-teams','opponent-player-profiles','opponent-motion-descriptions','opponent-tiered-refresh'])vm.runInContext(readAsset(name),sandbox);
const before=snapshot(sandbox.TEAM_DATA);
vm.runInContext(script,sandbox);
const after=snapshot(sandbox.TEAM_DATA);
const index=boot('index.html').sandbox.TEAM_DATA;
const match=boot('match.html').sandbox.TEAM_DATA;
for(const key of keys){
  const rev=revisions[key],old=before[key],fresh=after[key];
  assert.equal(old.label,rev.label);
  assert.equal(old.roster.flatMap(row=>row[2].split(',')).length,rev.solo.length);
  assert.equal(old.combos.length,rev.combos.length);
  for(const [name,skill,type,desc] of rev.solo){
    assert.notEqual(old.skillDetails[name][skill],desc);
    assert.ok(old.roster.find(row=>row[0]===name)[2].split(',').includes(skill+':'+type));
    assert.equal(fresh.skillDetails[name][skill],desc);
    for(const data of [index,match])assert.equal(data[key].skillDetails[name][skill],desc);
    old.skillDetails[name][skill]=desc;
  }
  for(const [name,type,members,desc] of rev.combos){
    const m=old.combos.find(m=>m.name===name);
    assert.equal(m.type,type);assert.deepEqual(m.members,members);assert.notEqual(m.desc,desc);
    assert.equal(fresh.combos.find(m=>m.name===name).desc,desc);
    for(const data of [index,match])assert.equal(data[key].combos.find(m=>m.name===name).desc,desc);
    m.desc=desc;
  }
  assert.deepEqual(fresh,old,key+' only the approved descriptions changed');
}
assert.deepEqual(after.world,before.world,'Japan is excluded');
assert.deepEqual(after.rival,before.rival,'World United is excluded');
console.log('PASSED: 332 approved descriptions on both pages, ten teams only.');
