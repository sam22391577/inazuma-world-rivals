import assert from 'node:assert/strict';
import {boot,read} from './dom-harness.mjs';

const moves=[
  {
    "player": "神童",
    "name": "剎那爆擊",
    "jp": "刹那ブースト",
    "previous": "和聲",
    "episode": 17,
    "desc": "神童將足球踢向空中，隨即以極快的速度追上足球，從不同方向連續施以踢擊，使足球在短時間內不斷加速。最後旋身猛踢足球，使球體伴隨手裏劍般的能量高速射向球門。"
  },
  {
    "player": "劍城",
    "name": "菊一文字",
    "jp": "菊一文字",
    "previous": "失落天使",
    "episode": 29,
    "desc": "劍城以電光石火般的速度掠過足球，施展宛如居合斬般的瞬間踢擊。足球受到銳利的力量衝擊，周圍綻放出巨大的菊花狀能量，伴隨四散的花瓣與耀眼光芒疾速射向球門。"
  }
];
for (const page of ['index.html','match.html']){
  const app=boot(page);
  const {TEAM_DATA,CanonSkills}=app.sandbox;
  const world=TEAM_DATA.world;
  let overlay;
  app.sandbox.document.body.appendChild=node=>{overlay=node;};
  for (const move of moves){
    const row=world.roster.find(row=>row[0]===move.player);
    assert.ok(row,'player is already a member of the team');
    const solo=row[2].split(',');
    assert.equal(solo.filter(skill=>skill===move.name+':射門').length,1);
    assert.ok(solo.includes(move.previous+':射門'),'previous moves remain');
    const entry=CanonSkills[move.player].skills.filter(skill=>skill.name===move.name);
    assert.equal(entry.length,1);
    assert.equal(entry[0].type,'射門');
    assert.equal(entry[0].jp,move.jp);
    assert.equal(entry[0].work,'動畫《GO 時空之石》・第'+move.episode+'話');
    assert.equal(entry[0].desc,move.desc);
    assert.ok(!world.skillDetails?.[move.player]?.[move.name]||world.skillDetails[move.player][move.name]===move.desc);
    assert.ok(!/極限合體|化身/.test(entry[0].desc));
    assert.equal(world.playerProfiles.filter(p=>p.name===move.player).length,1);
    const trigger=app.node(page==='index.html'?'team':'match-a',move.player);
    assert.ok(app.sandbox.PlayerDirectory.openProfile(world,move.player,trigger));
    const panel=overlay.querySelector('.player-directory-drawer');
    const tab=app.node('','');
    tab.dataset={playerDirectoryTab:'personal'};
    tab.closest=selector=>selector==='[data-player-directory-tab]'?tab:null;
    app.dispatch('click',tab,{},overlay);
    assert.ok(panel.innerHTML.includes('<strong>'+move.name+'</strong><span data-label-kind="射門">射門</span>'));
    assert.ok(panel.innerHTML.includes(move.desc));
    assert.ok(!overlay.hidden);
    app.sandbox.PlayerDirectory.closeProfile();
    for (const [name,pos,skills] of world.roster) {
      if(name!==move.player) assert.ok(!skills.split(',').includes(move.name+':射門'));
    }
  }
  assert.ok(!world.roster.some(row=>row[0]==='修'));
  const html=read('dist/'+page);
  assert.ok(html.includes('canon-skills.js?v=28')&&html.includes('teams-data.js?v=70'));
}
const unselected=boot('unselected.html').sandbox.UNSELECTED_PLAYER_DATA;
assert.ok(!unselected.playerProfiles.some(p=>p.name==='修'));
console.log('World individual shots: passed');
