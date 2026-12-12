import assert from 'node:assert/strict';
import {boot} from './dom-harness.mjs';

const app=boot('match.html');
const world=app.sandbox.TEAM_DATA.world;
const canon=app.sandbox.CanonSkills;
const expected={
  '圓堂':['偉大之手','防守','魔神格雷特'],
  '神童':['和聲','射門','奏者馬耶斯特羅'],
  '天馬':['正義之翼','射門','魔神飛馬阿克'],
  '豪炎寺':['爆熱風暴（化身）','射門','炎魔加薩德'],
  '劍城':['失落天使','射門','劍聖蘭斯洛特'],
  '白龍':['白色吐息','射門','聖獸閃光巨龍']
};

for(const [player,[move,type,keshin]] of Object.entries(expected)){
  const row=world.roster.find(item=>item[0]===player);
  assert.ok(row?.[2].split(',').includes(`${move}:${type}`),`${player} roster includes ${move}`);
  const skill=canon[player]?.skills.find(item=>item.name===move);
  assert.equal(skill?.type,type,`${move} has the requested category`);
  assert.ok(skill?.work.includes('化身技'),`${move} is identified as a Keshin move`);
  assert.ok(skill?.work.includes(keshin),`${move} identifies ${keshin}`);
  assert.ok(skill?.desc.length>=24,`${move} has a complete description`);
}

const serialized=JSON.stringify(world);
assert.ok(!serialized.includes('火焰之劍'));
assert.ok(!serialized.includes('ソード・オブ・ファイア'));
assert.ok(!serialized.includes('魔帝獅鷲'));
assert.equal(canon['豪炎寺'].skills.filter(skill=>skill.name==='爆熱風暴（化身）').length,1);

console.log(JSON.stringify({personalKeshinMoves:Object.keys(expected).length,threePlayerKeshinShot:'excluded'},null,2));
