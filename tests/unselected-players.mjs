import assert from 'node:assert/strict';
import {boot,read} from './dom-harness.mjs';

const app=boot('unselected.html');
const {UNSELECTED_PLAYER_DATA:team,PlayerPortraits,TEAM_DATA}=app.sandbox;
const roster=Array.from(team.playerProfiles);
const expected={
  '瞬木隼人':['FW','風',[87,86,70,60,99,65],98,1],
  '市川座名九郎':['FW','林',[91,79,70,63,82,68],92,1],
  '野咲櫻':['MF','風',[62,88,75,60,84,66],90,1],
  '九坂隆二':['MF','山',[82,74,65,78,71,59],88,1],
  '鐵角真':['DF','火',[81,67,66,88,83,61],92,2],
  '森村好葉':['DF','林',[48,72,64,80,85,62],87,1],
  '井吹宗正':['GK','風',[43,54,70,95,81,64],96,3],
  '西園信助':['GK','山',[60,65,69,93,80,65],94,2]
};
assert.equal(TEAM_DATA,undefined,'unselected catalog must not load team data');
assert.equal(team.showAttributes,false,'position labels are identical to the Japan directory');
assert.equal(roster.length,8);
assert.equal(new Set(roster.map(p=>p.name)).size,8);
const portraitIds=new Set();
for(const player of roster){
  const [role,attribute,ratings,exclusive,moveCount]=expected[player.name];
  assert.equal(player.role,role);
  assert.equal(player.attribute,attribute);
  assert.deepEqual(Object.keys(player.abilities),['射門','盤球','傳球','防守','速度','指揮／戰術判斷']);
  assert.deepEqual(Object.values(player.abilities),ratings);
  assert.equal(player.exclusive.score,exclusive);
  assert.ok(player.desc.length>45&&player.exclusive.desc.length>20);
  const skills=team.skillDetails[player.name];
  assert.equal(Object.keys(skills).length,moveCount);
  assert.ok(Object.values(skills).every(desc=>desc.length>25));
  const record=PlayerPortraits.get(player.name);
  assert.ok(record?.source.startsWith('https://zukan.inazuma.jp/'));
  assert.ok(record.file.endsWith(record.officialId+'.png'));
  portraitIds.add(record.officialId);
}
assert.equal(portraitIds.size,8);
assert.equal(team.combos.length,1);
assert.equal(team.combos[0].name,'黑色黎明');
assert.equal(team.combos[0].members.join('＋'),'瞬木隼人＋劍城京介');
assert.equal(Object.values(team.skillDetails).reduce((n,v)=>n+Object.keys(v).length,0),12);
assert.ok(!/靈魂|化身|極限合體|Mixi Max|可能面臨的挑戰/.test(JSON.stringify(team)));

const root=app.get('#unselectedRoot');
assert.ok(root.innerHTML.includes('未入選球員'));
assert.ok(root.innerHTML.includes('全部 8'));
for(const label of ['前鋒','中場','後衛','守門員'])assert.ok(root.innerHTML.includes(label+' 2'));
for(const p of roster)assert.ok(root.innerHTML.includes(p.name));
assert.ok(!root.innerHTML.includes('屬性'),'cards do not display attributes');
const overlay=root.querySelector('[data-player-directory-overlay]');
const panel=root.querySelector('.player-directory-drawer');
function click(owner,selector,dataset={}){
  const node=app.node('','');
  node.dataset=dataset;
  node.closest=q=>q===selector?node:null;
  app.dispatch('click',node,{},owner);
}
for(const p of roster){
  click(root,'[data-player-directory-player]',{playerDirectoryPlayer:p.name});
  assert.equal(overlay.hidden,false);
  assert.ok(!panel.innerHTML.includes('屬性'),'profile position label omits attributes');
  assert.ok(panel.innerHTML.includes('<small class="player-directory-hero-title">'+p.title+'</small>'),'profile subtitle displays title only');
  assert.ok(p.school&&p.attribute,'underlying school and attribute data are preserved');
  click(overlay,'[data-player-directory-close]');
  assert.equal(overlay.hidden,true);
}
click(root,'[data-player-directory-player]',{playerDirectoryPlayer:'瞬木隼人'});
assert.equal(overlay.hidden,false);
assert.ok(panel.innerHTML.includes('疾風奔襲')&&panel.innerHTML.includes('速度 99分'));
click(overlay,'[data-player-directory-tab]',{playerDirectoryTab:'personal'});
assert.ok(panel.innerHTML.includes('跑酷攻擊'));
click(overlay,'[data-player-directory-tab]',{playerDirectoryTab:'combo'});
assert.ok(panel.innerHTML.includes('黑色黎明')&&panel.innerHTML.includes('瞬木隼人＋劍城京介'));
click(overlay,'[data-player-directory-close]');
assert.equal(overlay.hidden,true);
for(const page of ['index.html','match.html']){
  const html=read('dist/'+page);
  assert.ok(html.includes('href="./unselected.html"'));
  assert.ok(!html.includes('unselected-players.js'));
}
console.log('8 unselected profiles, 6 ratings each, 12 individual moves, 1 combination, 8 unique official portrait IDs; separate team data and directory interactions passed.');
