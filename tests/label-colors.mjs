import assert from 'node:assert/strict';
import {boot,read} from './dom-harness.mjs';

const app=boot('index.html');
const {TEAM_DATA,LabelColors,PlayerDirectory}=app.sandbox;
const keys=['world','rival',...app.sandbox.LATEST_OPPONENT_KEYS];
assert.equal(keys.length,11);
const snapshot=JSON.stringify(keys.map(key=>TEAM_DATA[key]));
let solo=0,combos=0,keeperSolo=0,keeperCombos=0;
const types=['射門','防守','進攻','搶球','守門'];
const chooseFilter=kind=>{
  const button=app.node('','');
  button.closest=s=>s==='[data-filter]'?button:null;
  button.dataset={filter:kind};
  app.dispatch('click',button);
};
for(const key of keys){
  const team=TEAM_DATA[key];
  const select=app.get('#teamSelect');
  select.value=key;app.dispatch('change',select,{},select);
  const directory=PlayerDirectory.render(team.playerProfiles);
  for(const role of ['FW','MF','DF','GK']){
    assert.ok(directory.includes('data-label-role="'+role+'"'),key+' '+role);
  }
  assert.ok(app.get('#lines').innerHTML.includes('data-label-role='));
  for(const [name,role,encoded] of team.roster){
    for(const entry of encoded.split(',').filter(Boolean)){
      const [move,type]=entry.split(':');solo++;
      const expected=type==='防守'&&role==='GK'?'守門':type;
      assert.equal(LabelColors.moveType({name:move,type},team,name),expected,key+' '+move);
      if(expected==='守門')keeperSolo++;
    }
  }
  const expectedCounts=Object.fromEntries(types.map(kind=>[kind,0]));
  for(const move of team.combos){
    const expected=move.type==='防守'&&move.members.some(name=>team.roster.some(r=>r[0]===name&&r[1]==='GK'))?'守門':move.type;
    assert.equal(LabelColors.moveType(move,team),expected,key+' '+move.name);
    expectedCounts[expected]=(expectedCounts[expected]||0)+1;
    combos++;if(expected==='守門')keeperCombos++;
  }
  // Verify actual team-app filter output and card labels, not just classifier.
  for(const kind of types){
    chooseFilter(kind);
    const html=app.get('#combos').innerHTML;
    const labels=[...html.matchAll(/data-label-kind="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(labels.length,expectedCounts[kind],key+' '+kind+' filter count');
    assert.ok(labels.every(label=>label===kind),key+' '+kind+' filter classification');
  }
  chooseFilter('all');
  assert.equal([...app.get('#combos').innerHTML.matchAll(/data-label-kind="/g)].length,team.combos.length,key+' all filter');
}
assert.equal(JSON.stringify(keys.map(key=>TEAM_DATA[key])),snapshot,'All team data must remain unchanged');
assert.ok(keeperSolo>20&&keeperCombos>10);
// Goalkeeping players with non-goalkeeping attacks must retain those categories.
assert.equal(LabelColors.moveType({name:'X爆破',type:'射門'},TEAM_DATA.rival,'洛可可'),'射門');
assert.equal(LabelColors.moveType({name:'永恆之槍',type:'射門'},TEAM_DATA.rival,'砂木沼治'),'射門');

const unselected=boot('unselected.html');
const team=unselected.sandbox.UNSELECTED_PLAYER_DATA;
const root=unselected.get('#unselectedRoot'),overlay=root.querySelector('[data-player-directory-overlay]'),panel=root.querySelector('.player-directory-drawer');
const click=(owner,selector,dataset={})=>{
  const node=unselected.node('','');node.dataset=dataset;node.closest=q=>q===selector?node:null;
  unselected.dispatch('click',node,{},owner);
};
for(const [name,role,encoded] of team.roster){
  click(root,'[data-player-directory-player]',{playerDirectoryPlayer:name});
  assert.ok(panel.innerHTML.includes('data-label-role="'+role+'"'));
  click(overlay,'[data-player-directory-tab]',{playerDirectoryTab:'personal'});
  const expected=encoded.split(',').filter(Boolean).map(entry=>{
    const [,type]=entry.split(':');return role==='GK'&&type==='防守'?'守門':type;
  });
  assert.deepEqual([...panel.innerHTML.matchAll(/data-label-kind="([^"]+)"/g)].map(m=>m[1]),expected,name);
  click(overlay,'[data-player-directory-close]');
}
for(const html of ['index.html','match.html','unselected.html']){
  const page=read('dist/'+html);
  assert.ok(page.includes('label-colors.css?v=1'));
  assert.ok(page.includes('label-colors.js?v=1'));
}
const css=read('dist/assets/label-colors.css');
for(const color of ['#ffb0ad','#afd9ff','#a7eac6','#ffdc95','#c9b8ff','#ffabab','#ffd98a','#9cd9ff'])assert.ok(css.includes(color));
const match=boot('match.html');
assert.ok(match.get('#aLines').innerHTML.includes('data-label-role='));
assert.ok(match.get('#bLines').innerHTML.includes('data-label-role='));
console.log(JSON.stringify({teams:keys.length,solo,combos,keeperSolo,keeperCombos,unselected:team.roster.length,filters:'passed',match:'passed',dataUnchanged:true}));
