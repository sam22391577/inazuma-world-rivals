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
  '班達・克洛古 Jr.':['MF','風',[63,77,70,64,83,60],83,0],
  '浪川蓮助':['FW','風',[86,90,74,60,86,75],90,1],
  '南澤篤志':['FW','風',[82,87,75,57,84,64],87,1],
  '喜多一番':['FW','林',[80,83,77,65,86,74],86,0],
  '黑裂真命':['MF','火',[85,89,80,73,83,77],89,1],
  '貴志部大河':['MF','山',[78,83,88,77,80,85],88,0],
  '真帆路正':['MF','林',[89,81,73,80,77,78],89,1],
  '真狩銀次郎':['DF','風',[58,70,67,89,80,67],89,0],
  '護卷徹郎':['DF','風',[55,59,67,88,71,72],88,1],
  '千宮路大和':['GK','火',[45,54,70,92,73,83],92,2],
  '御門春馬':['FW','山',[88,78,72,61,81,76],88,1],
  '逸見久仁彥':['FW','火',[82,80,72,58,78,74],82,0],
  '飛鳥寺朔也':['MF','風',[70,79,76,81,77,69],81,0],
  '佐佐鬼嚴':['MF','林',[72,75,78,73,68,74],78,0],
  '龍崎皇兒':['DF','風',[59,75,71,88,83,71],88,0],
  '蒲田太留彥':['DF','山',[54,62,66,81,68,66],81,0],
  '雅野麗一':['GK','林',[42,49,65,88,69,70],88,1],
  '瀧總介':['FW','山',[84,83,67,53,80,59],84,1],
  '瀧快彥':['FW','山',[78,81,77,55,80,72],81,0],
  '清水柳人':['MF','風',[67,82,77,65,76,68],82,1],
  '和泉奏秋':['MF','風',[72,75,80,62,72,70],80,1],
  '跳澤真波':['MF','火',[66,75,72,63,77,56],77,0],
  '大磯川太郎':['DF','林',[56,54,65,82,62,60],82,0],
  '山裂虎太郎':['DF','火',[54,70,64,79,83,65],83,0],
  '硬山強':['GK','山',[43,48,62,83,65,64],83,1],
  '影山輝':["FW","林",[83,79,68,56,80,59],85,1],
  '倉間典人':["FW","山",[79,74,64,57,77,60],79,1],
  '濱野海士':["MF","風",[65,79,74,70,76,62],80,1],
  '速水鶴正':["MF","風",[54,75,70,65,92,56],92,1],
  '一乃七助':["MF","風",[58,70,80,67,72,76],80,0],
  '青山俊介':["MF","林",[51,65,77,63,67,74],77,1],
  '水森龍也':["MF","風",[59,68,71,60,70,56],71,0],
  '霧野蘭丸':["DF","林",[58,73,76,90,81,75],91,2],
  '車田剛一':["DF","火",[58,73,66,84,81,63],85,1],
  '小坂元成':["DF","火",[54,62,63,73,68,57],73,0],
  '三國太一':["GK","火",[42,48,65,86,61,76],87,4],
  "李忠允":["FW","林",[85,84,73,56,94,73],94,1],
  "裴正浩":["DF","山",[60,66,65,84,76,63],84,1],
  "南到賢":["GK","火",[43,49,59,81,64,60],81,1],
  "科爾・拉爾傑":["MF","火",[84,81,80,67,80,80],85,1],
  "歐加・巴斯芬":["FW","風",[82,77,68,56,80,64],82,1],
  "賽義德・阿什拉夫":["FW","山",[87,85,73,64,83,77],88,1],
  "蘇丹・卡拉姆":["GK","火",[44,51,60,83,64,62],83,1],
  "太姆剛・挾":["FW","林",[86,84,70,60,85,67],87,1],
  "納帕・拉達姆":["DF","林",[65,76,77,87,83,80],88,0],
  "亞姆・布拉訪":["DF","火",[67,70,67,84,79,67],85,0],
  "由德姆・卡恰依":["GK","風",[48,52,60,85,67,65],86,1],
  "馬克西姆・阿杜洛夫":["FW","林",[88,80,70,58,82,68],89,1],
  "多米特利・瑟比洛夫":["FW","山",[86,85,76,62,86,79],87,1],
  "羅蘭・拉扎列夫":["MF","火",[76,85,79,65,81,72],85,1],
  "米莎・埃雷明":["DF","火",[62,72,79,85,78,82],85,0],
  "塞爾蓋・切爾諾夫":["DF","風",[61,69,70,85,76,69],85,0],
  "阿列克謝・卡爾諾夫":["GK","林",[43,53,69,86,68,70],87,1]
};
assert.equal(TEAM_DATA,undefined,'unselected catalog must not load team data');
assert.equal(team.showAttributes,false,'position labels are identical to the Japan directory');
assert.equal(roster.length,69);
assert.equal(new Set(roster.map(p=>p.name)).size,69);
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
assert.equal(portraitIds.size,69);
assert.equal(team.combos.length,9);
assert.equal(team.combos[0].name,'黑色黎明');
assert.equal(team.combos[0].members.join('＋'),'瞬木隼人＋劍城京介');
assert.equal(Object.values(team.skillDetails).reduce((n,v)=>n+Object.keys(v).length,0),56);
assert.ok(!/靈魂|化身|極限合體|Mixi Max|可能面臨的挑戰/.test(JSON.stringify(team)));

const root=app.get('#unselectedRoot');
assert.ok(root.innerHTML.includes('未入選球員'));
assert.ok(root.innerHTML.includes('全部 69'));
assert.ok(root.innerHTML.includes('69 人'));
for(const label of ['前鋒 20','中場 23','後衛 20','守門員 11'])assert.ok(root.innerHTML.includes(label));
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
assert.equal(JSON.stringify(roles),JSON.stringify({'阿魯貝嘉・葛登':'DF','克傑魯馬・悟阿古':'MF','羅丹・加斯古斯':'FW','喜多一番':'MF','真帆路正':'DF'}));
const comboNames=team.combos.map(c=>c.name).join('／');
assert.equal(comboNames,'黑色黎明／伊甸嗥鳴／皇帝企鵝2號／旋渦藻海V2／魔幻交叉／大閘殺／死亡三角洲ZZ／死神鐮刀中斷／迴旋血滴子');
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
// Keep GO Raimon reserve-only players out, including all nine not promoted to the first team.
for(const name of ['虻山保','向坂悟','森杉久','桃山我聞','星野隆平','梨巢野健太','茂日寬太','石狩雷太','吉良周吾','松風天馬','神童拓人','劍城京介','錦龍馬','天城大地','狩屋正樹']) assert.ok(!roster.some(p=>p.name===name),'excluded: '+name);
// Explicitly exclude the nine reserve-only players and the existing roster members.
for(const name of ['增荒門輝','中邑未散','霞野迅太','華村薰','大杉太','鬼怒川我貫','遊海瑞','五色潤','川內廣明','白龍','雪村豹牙','大瀧殿男','成田賢也','五木勝正','洞澤秀二','河宮幸多','石川神兵','湖沼枠']){
  assert.ok(!roster.some(p=>p.name===name),'excluded: '+name);
}
for(const [name,title,members] of [
  ['飛鳥寺朔也','旋渦藻海V2','蒲田太留彥＋飛鳥寺朔也'],
  ['逸見久仁彥','魔幻交叉','逸見久仁彥＋佐佐鬼嚴'],
  ['山裂虎太郎','大閘殺','大磯川太郎＋山裂虎太郎'],
  ['貴志部大河','死亡三角洲ZZ','貴志部大河＋和泉奏秋＋跳澤真波'],
  ['亞姆・布拉訪','死神鐮刀中斷','布拉訪＋拉達姆'],
  ['納帕・拉達姆','死神鐮刀中斷','布拉訪＋拉達姆'],
  ['塞爾蓋・切爾諾夫','迴旋血滴子','切爾諾夫＋埃雷明'],
  ['米莎・埃雷明','迴旋血滴子','切爾諾夫＋埃雷明']
]){
  click(root,'[data-player-directory-player]',{playerDirectoryPlayer:name});
  click(overlay,'[data-player-directory-tab]',{playerDirectoryTab:'combo'});
  assert.ok(panel.innerHTML.includes(title)&&panel.innerHTML.includes(members));
  click(overlay,'[data-player-directory-close]');
}
assert.equal(team.combos.at(-2).members.join('＋'),'亞姆・布拉訪＋納帕・拉達姆');
assert.equal(team.combos.at(-1).members.join('＋'),'塞爾蓋・切爾諾夫＋米莎・埃雷明');
const asianPlayers=[["李忠允",[["迅捷之火","射門"]]],["裴正浩",[["地走火焰","搶球"]]],["南到賢",[["大爆發相撲推手","守門"]]],["科爾・拉爾傑",[["史前巨鯊","射門"]]],["歐加・巴斯芬",[["史前巨鯊","射門"]]],["賽義德・阿什拉夫",[["石油衝刺","射門"]]],["蘇丹・卡拉姆",[["乾旱打擊","守門"]]],["太姆剛・挾",[["象牙衝擊","射門"]]],["納帕・拉達姆",[]],["亞姆・布拉訪",[]],["由德姆・卡恰依",[["殺手肘擊","守門"]]],["馬克西姆・阿杜洛夫",[["黃金狂熱","射門"]]],["多米特利・瑟比洛夫",[["黃金狂熱","射門"]]],["羅蘭・拉扎列夫",[["絲路幻象","進攻"]]],["米莎・埃雷明",[]],["塞爾蓋・切爾諾夫",[]],["阿列克謝・卡爾諾夫",[["扭轉攔截","守門"]]]];
for(const [name,moves] of asianPlayers){
  click(root,'[data-player-directory-player]',{playerDirectoryPlayer:name});
  click(overlay,'[data-player-directory-tab]',{playerDirectoryTab:'personal'});
  for(const [move,type] of moves){assert.ok(panel.innerHTML.includes(move));assert.ok(panel.innerHTML.includes('data-label-kind="'+type+'"'));}
  if(!moves.length)assert.ok(panel.innerHTML.includes('目前沒有可顯示的個人必殺技'));
  click(overlay,'[data-player-directory-close]');
  assert.ok(!Object.values(team.skillDetails[name]).some(d=>d.includes('遊戲版')));
}
assert.ok(!roster.some(p=>p.name==='羅伯・史達克'));
const live=boot('index.html').sandbox.TEAM_DATA;
const existing=new Set(Object.values(live).flatMap(t=>t.playerProfiles.map(p=>p.fullName)));
assert.ok(roster.every(p=>!existing.has(p.fullName)),'unselected players are not already in either existing team');
for(const n of ['跳澤真波','大磯川太郎','山裂虎太郎']){
  assert.ok(roster.some(p=>p.name===n)&&team.combos.some(c=>c.members.includes(n)),n+' retained for combination move');
}
for(const n of ['大瀧殿男','成田賢也','五木勝正','洞澤秀二','河宮幸多','石川神兵','湖沼枠']){
  assert.ok(!team.combos.some(c=>c.members.includes(n)),n+' has no combination move');
  assert.equal(PlayerPortraits.get(n),undefined);
}
console.log('69 unselected profiles; 17 GO Galaxy Asian qualifier players added, 56 individual moves and 9 combinations; 69 distinct portrait IDs.');
