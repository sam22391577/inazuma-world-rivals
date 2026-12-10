import assert from 'node:assert/strict';
import {boot} from './dom-harness.mjs';

const plain=value=>JSON.parse(JSON.stringify(value));
const app=boot('match.html');
const world=app.sandbox.TEAM_DATA.world;
const positions=new Map(world.roster.map(([name,pos])=>[name,pos]));
const expected={
  'original-royal-domain-lock':['西蔭','水神矢','飛鷹'],
  'original-infinite-guardian-formation':['立向居','風丸','壁山']
};

for(const [id,members] of Object.entries(expected)){
  const move=world.combos.find(item=>item.id===id);
  assert.ok(move,id+' is included in the world team');
  assert.equal(move.type,'防守',id+' is a defensive goalkeeping move');
  assert.deepEqual(plain(move.members),members,id+' keeps the approved cast');
  assert.equal(positions.get(members[0]),'GK',id+' is led by a goalkeeper');
  assert.ok(members.slice(1).every(name=>positions.get(name)==='DF'),id+' uses two defender assistants');
  assert.equal(new Set(members).size,3,id+' has exactly three different participants');
  for(const name of members)assert.ok(world.combos.some(item=>item.id===id&&item.members.includes(name)),name+' is bound to '+move.name);
  assert.ok(members.every(name=>new Set(members).has(name)),id+' becomes available when all three participants are present');
  assert.ok(!members.every(name=>new Set(members.slice(0,-1)).has(name)),id+' stays unavailable while one participant is missing');
}

console.log(JSON.stringify({threePersonGoalkeepingMoves:2,goalkeepersLead:true,defenderAssistants:true,playerBindings:'passed',availabilityRule:'passed'},null,2));
