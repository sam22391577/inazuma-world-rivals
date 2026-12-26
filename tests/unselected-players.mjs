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
  '西園信助':['GK','山',[60,65,69,93,80,65],94,2],
  '阿魯貝嘉・葛登':['GK','火',[52,62,78,95,70,86],95,1],
  '巴爾加・塞克斯':['DF','山',[65,53,58,95,56,56],95,1],
  '克傑魯馬・悟阿古':['DF','山',[66,81,85,83,84,83],85,1],
  '波外・裘蕾莉':['MF','風',[60,84,82,68,79,81],84,1],
  '希拉麗・弗蕾露':['MF','風',[68,91,81,65,85,69],91,1],
  '羅丹・加斯古斯':['MF','火',[86,81,76,62,82,76],87,1],
  '琉喀爾・巴藍':['FW','林',[89,82,78,60,83,73],92,0],
  '剛達雷斯・巴藍':['FW','林',[88,78,72,59,81,60],91,0],
  '班達・克洛古 Jr.':['MF','風',[63,77,70,64,83,60],83,0]
};
assert.equal(TEAM_DATA,undefined,'unselected catalog must not load team data');
assert.equal(team.showAttributes,false,'position labels are identical to the Japan directory');
assert.equal(roster.length,17);
assert.equal(new Set(roster.map(p=>p.name)).size,17);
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
assert.equal(portraitIds.size,17);
assert.equal(team.combos.length,3);
assert.equal(team.combos[0].name,'黑色黎明');
assert.equal(team.combos[0].members.join('＋'),'瞬木隼人＋劍城京介');
assert.equal(Object.values(team.skillDetails).reduce((n,v)=>n+Object.keys(v).length,0),18);
assert.ok(!/靈魂|化身|極限合體|Mixi Max|可能面臨的挑戰/.test(JSON.stringify(team)));

const root=app.get('#unselectedRoot');
assert.ok(root.innerHTML.includes('未入選球員'));
assert.ok(root.innerHTML.includes('全部 17'));
assert.ok(root.innerHTML.includes('17 人'));
for(const label of ['前鋒 5','中場 7','後衛 5','守門員 3'])assert.ok(root.innerHTML.includes(label));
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
  if(p.secondaryRole){
    assert.ok(panel.innerHTML.includes('data-label-role="'+p.role+'"'));
    assert.ok(panel.innerHTML.includes('data-label-role="'+p.secondaryRole+'"'));
  }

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
const roles=Object.fromEntries(roster.filter(p=>p.secondaryRole).map(p=>[p.name,p.secondaryRole]));
assert.equal(JSON.stringify(roles),JSON.stringify({'阿魯貝嘉・葛登':'DF','克傑魯馬・悟阿古':'MF','羅丹・加斯古斯':'FW'}));
const comboNames=team.combos.map(c=>c.name).join('／');
assert.equal(comboNames,'黑色黎明／伊甸嗥鳴／皇帝企鵝2號');
for (const n of ['琉喀爾・巴藍','剛達雷斯・巴藍']){
  click(root,'[data-player-directory-player]',{playerDirectoryPlayer:n});
  click(overlay,'[data-player-directory-tab]',{playerDirectoryTab:'combo'});
  assert.ok(panel.innerHTML.includes('伊甸嗥鳴')&&panel.innerHTML.includes('皇帝企鵝2號'));
  click(overlay,'[data-player-directory-close]');
}
click(root,'[data-player-directory-player]',{playerDirectoryPlayer:'阿魯貝嘉・葛登'});
click(overlay,'[data-player-directory-tab]',{playerDirectoryTab:'personal'});
assert.ok(panel.innerHTML.includes('火山頭槌')&&panel.innerHTML.includes('遊戲版招式')&&panel.innerHTML.includes('data-label-kind="守門"'));
click(overlay,'[data-player-directory-close]');
click(root,'[data-player-directory-player]',{playerDirectoryPlayer:'班達・克洛古 Jr.'});
click(overlay,'[data-player-directory-tab]',{playerDirectoryTab:'personal'});
assert.ok(panel.innerHTML.includes('目前沒有可顯示的個人必殺技'));
click(overlay,'[data-player-directory-close]');
for(const page of ['index.html','match.html']){
  const html=read('dist/'+page);
  assert.ok(html.includes('href="./unselected.html"'));
  assert.ok(!html.includes('unselected-players.js'));
}
console.log('17 unselected profiles, 6 ratings each, 18 individual moves, 3 combinations, 17 unique official portrait IDs; secondary roles and separate team data verified.');
