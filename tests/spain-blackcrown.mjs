import assert from 'node:assert/strict';
import {boot} from './dom-harness.mjs';

const names={
  "里卡多・內維": "里卡多・納瓦羅",
  "托馬索・里瓦": "托馬斯・里瓦斯",
  "恩佐・法里尼": "恩里克・費雷爾",
  "馬提亞・洛迪": "馬提亞斯・羅哈斯",
  "盧卡・莫雷蒂": "盧卡斯・莫雷諾",
  "達里奧・薩爾蒂": "達里奧・薩拉斯",
  "米洛・羅塞蒂": "米格爾・羅薩萊斯",
  "法比奧・吉里": "法比安・希爾",
  "阿爾多・貝爾蒂": "阿爾瓦羅・貝爾納爾",
  "尼可・文圖里": "尼可拉斯・維加",
  "雷納托・菲奧里": "雷納托・弗洛雷斯"
};
const renamed=name=>names[name]||name;
const oldLines=[
  ['雷納托・菲奧里','尼可・文圖里'],
  ['法比奧・吉里','阿爾多・貝爾蒂'],
  ['米洛・羅塞蒂','達里奧・薩爾蒂'],
  ['托馬索・里瓦','馬提亞・洛迪','恩佐・法里尼','盧卡・莫雷蒂'],
  ['里卡多・內維']
];
const expectedLines=oldLines.map(row=>row.map(renamed));
const plain=value=>JSON.parse(JSON.stringify(value));
const app=boot('index.html',{
  'inazuma-selected-team-v1':'verona',
  'inazuma-opponent-verona-v1':JSON.stringify({fi:0,formationName:'夜翼雙軸',lines:oldLines,selected:'尼可・文圖里',view:'formation'})
});
const data=app.sandbox.TEAM_DATA;
const spain=data.verona,italy=data.blackcrown;
assert.equal(spain.label,'西班牙代表・銀翼夜梟');
assert.equal(spain.roster.length,11);
assert.deepEqual(plain(spain.roster.map(row=>row[0])),Object.values(names));
assert.deepEqual(plain(spain.playerProfiles.map(p=>p.name)),Object.values(names));
assert.deepEqual(plain(spain.nameAliases),names);
assert.ok(spain.playerProfiles.every(p=>!p.desc.includes('黑瀨')));
assert.ok(spain.stars.every(p=>!p.desc.includes('黑瀨')));
assert.ok(!spain.intro.includes('黑瀨'));
assert.equal(spain.formations[0].shape,'4-2-2-2');
assert.equal(spain.formations[0].name,'夜翼雙軸');
for(const move of [...spain.combos,...spain.tactics]){
  assert.ok(move.members.every(name=>spain.roster.some(row=>row[0]===name)));
}
assert.equal(italy.label,'義大利代表・黑冠天穹');
assert.ok(italy.intro.includes('黑瀨過去所屬的隊伍'));
assert.equal(italy.playerProfiles.filter(p=>p.desc.includes('黑瀨')).length,5);
const restored=JSON.parse(app.storage.get('inazuma-opponent-verona-v1'));
assert.deepEqual(restored.lines,expectedLines,'renamed saved formation preserves custom swaps');
assert.equal(restored.selected,'尼可拉斯・維加');
const side=app.get('#teamSelect');side.value='blackcrown';app.dispatch('change',side,{},side);
const matchup=app.get('#japanMatchup').innerHTML;
assert.ok(app.get('#activeTeamName').textContent.includes('黑冠天穹'));
const matched=matchup.match(/<h4>頂尖攻守體系的雙重壓力<\/h4>[\s\S]*?<\/article>/);
assert.ok(matched,'the fourth matchup is rendered');
assert.ok(!matched[0].includes('黑瀨'),'the fourth matchup does not concern Kurose');
const match=boot('match.html',{'inazuma-match-lineups-v3':JSON.stringify({a:{teamKey:'verona',fi:0,lines:oldLines,selected:'尼可・文圖里'},b:{teamKey:'blackcrown',fi:0,lines:plain(italy.formations[0].lines),selected:null},flipped:false})});
const savedMatch=JSON.parse(match.storage.get('inazuma-match-lineups-v3'));
assert.deepEqual(savedMatch.a.lines,expectedLines,'match view migrates old player names');
assert.equal(savedMatch.a.selected,'尼可拉斯・維加');
console.log('Spain roster, old saved lineups, Italy history and fourth matchup passed.');
