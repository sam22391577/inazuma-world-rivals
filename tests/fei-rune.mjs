import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import vm from 'node:vm';

const read=path=>fs.readFileSync(new URL('../'+path,import.meta.url),'utf8');
const sandbox={};
sandbox.window=sandbox;
vm.createContext(sandbox);
for(const file of ['canon-skills.js','canon-combos.js','teams-data.js','national-teams.js']){
  vm.runInContext(read('dist/assets/'+file),sandbox,{filename:file});
}

const roster=sandbox.TEAM_DATA.world.roster;
const fei=roster.find(([name])=>name==='菲・魯恩');
assert.ok(fei,'Fei is included in the Japan roster');
assert.equal(fei[1],'FW');
assert.deepEqual(fei[2].split(','),['彈躍之兔:射門','王者之牙:射門','滿月衝擊:射門']);

const profile=sandbox.TEAM_DATA.world.playerProfiles.find(player=>player.name==='菲・魯恩');
assert.ok(profile,'Fei has a player profile');
assert.deepEqual(JSON.parse(JSON.stringify(profile.abilities)),{
  '射門':96,'盤球':96,'傳球':84,'防守':79,'速度':98,'指揮／戰術判斷':87
});
assert.equal(profile.abilities['射門'],96);
assert.ok(profile.abilities['射門']<sandbox.TEAM_DATA.world.playerProfiles.find(player=>player.name==='白龍').abilities['射門']);
assert.ok(Math.max(...Object.values(profile.abilities))-Math.min(...Object.values(profile.abilities))>=19,'strengths and weaknesses are visibly separated');

const solo=sandbox.CanonSkills['菲・魯恩'].skills;
assert.deepEqual(JSON.parse(JSON.stringify(solo.map(skill=>skill.name))),['彈躍之兔','王者之牙','滿月衝擊']);
const combo=sandbox.TEAM_DATA.world.combos.find(move=>move.name==='極致之兔');
assert.ok(combo,'Extreme Rabbit is available to the team');
assert.deepEqual(JSON.parse(JSON.stringify(combo.members)),['菲・魯恩','天馬']);

const forbidden=['古代之牙','最強十一人波動','極限合體','化身'];
const feiText=JSON.stringify({solo,combo});
for(const term of forbidden)assert.ok(!feiText.includes(term),term+' must not appear in Fei technique content');

const portraits=JSON.parse(read('dist/assets/portrait-sources.json'));
const portrait=portraits.find(record=>record.label==='菲・魯恩');
assert.ok(portrait,'Fei has an official portrait mapping');
const image=fs.readFileSync(new URL('../dist/'+portrait.file,import.meta.url));
assert.equal(crypto.createHash('sha256').update(image).digest('hex'),portrait.sha256);

console.log(JSON.stringify({
  player:'菲・魯恩',role:fei[1],ratings:profile.abilities,
  soloMoves:solo.map(skill=>skill.name),combo:combo.name,
  removedMoves:['古代之牙','最強十一人波動'],portrait:'verified'
},null,2));
