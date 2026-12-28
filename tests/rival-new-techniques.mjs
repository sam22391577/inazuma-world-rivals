import assert from 'node:assert/strict';
import {boot,read} from './dom-harness.mjs';
const solo=[
  [
    "李昊",
    "疾影連步",
    "進攻",
    "李昊以短促的呼吸帶動雙腳，在腳尖與腳背之間連續撥動足球，青色殘影隨著高速踏步向兩側延伸。最後突然收縮步幅，以交叉觸球改變移動方向，沿著銳利折線加速穿出。"
  ],
  [
    "李昊",
    "寸勁裂空",
    "射門",
    "李昊壓低身體貼近足球，雙腿以武術步法快速換位，在極短距離內將力量集中於腳尖，瞬間踢中球心。青白色氣勁隨踢擊向前爆發，足球拖曳細長雷光，沿低平軌跡疾速射向球門。"
  ],
  [
    "克拉里奧",
    "晶稜幻步",
    "進攻",
    "克拉里奧以細膩的腳法連續拉動足球，周圍浮現多面閃耀的鑽石晶面。透過腳底轉球與身體重心的切換，讓足球沿著不同晶面的折射方向快速移動，最後踏出俐落的一步帶球突破。"
  ],
  [
    "克拉里奧",
    "鑽核爆星",
    "射門",
    "克拉里奧反覆踢擊足球，使球體凝聚成密度極高的鑽石核心，隨後以強力抽射釋放蓄積的能量。足球在飛行途中逐層碎裂，核心迸發耀眼光芒並再次加速，伴隨猛烈的衝擊波轟向球門。"
  ]
];
const combos=[
  [
    "rival-swift-thunder-tiger",
    "迅雷虎嘯",
    [
      "李昊",
      "虎丸"
    ],
    "李昊沿著閃電般的軌跡連續加速，虎丸則踏地凝聚猛虎般的力量。兩人從足球左右兩側同步重踢，青白雷光纏繞金色猛虎，化為帶有猛烈旋轉與爆發力的高速射門，貼近草地奔向球門。"
  ],
  [
    "rival-frost-thunder-dragon",
    "霜雷龍襲",
    [
      "李昊",
      "雪村",
      "崔昌秀"
    ],
    "崔昌秀旋身將足球踢入龍形氣流，李昊與雪村沿著雷光及冰晶形成的雙重軌道高速追上足球，從兩側同步凌空重踢。寒霜與雷電交織於巨龍身軀，伴隨足球急速俯衝球門。"
  ],
  [
    "rival-sacred-diamond-verdict",
    "聖鑽裁決",
    [
      "克拉里奧",
      "艾德卡"
    ],
    "克拉里奧將足球凝聚成巨大的鑽石光核，艾德卡的腳下則浮現金色聖劍。兩人同步躍起並從左右兩側共同重踢，使鑽石與聖劍融合成巨大的水晶劍刃，挾帶金白色光芒直線貫向球門。"
  ],
  [
    "rival-prismatic-refraction",
    "萬象折射",
    [
      "克拉里奧",
      "加塞爾",
      "不動"
    ],
    "不動以旋轉踢擊將足球送入空中，加塞爾與克拉里奧從不同方向同步重踢，使冰晶與鑽石碎片形成多重折射光面。足球在光面之間連續改變飛行角度，最後匯聚成一道耀眼光束射向球門。"
  ]
];
const plain=value=>JSON.parse(JSON.stringify(value));
for(const page of ['index.html','match.html']){
  const app=boot(page);
  const {TEAM_DATA,LabelColors,PlayerDirectory,ComboNames}=app.sandbox;
  const team=TEAM_DATA.rival,world=TEAM_DATA.world;
  const rosterNames=team.roster.map(row=>row[0]);
  assert.equal(new Set(rosterNames).size,rosterNames.length);
  assert.equal(team.roster.find(row=>row[0]==='李昊')[2],'天空隼彈:射門,疾影連步:進攻,寸勁裂空:射門');
  assert.equal(team.roster.find(row=>row[0]==='克拉里奧')[2],'鑽石射線:射門,曲線鑽石射線:射門,鑽石之刃:射門,晶稜幻步:進攻,鑽核爆星:射門');
  for(const [player,name,type,desc] of solo){
    assert.equal(team.skillDetails[player][name],desc);
    assert.equal(LabelColors.moveType({name,type},team,player),type);
    assert.ok(!world.roster.some(row=>(row[2]||'').split(',').some(x=>x===name+':'+type)));
  }
  for(const [id,name,members,desc] of combos){
    const matches=team.combos.filter(move=>move.id===id||move.name===name);
    assert.equal(matches.length,1);
    const move=matches[0];
    assert.equal(move.id,id);
    assert.equal(move.name,name);
    assert.equal(move.type,'射門');
    assert.equal(move.group,'原創合體');
    assert.equal(move.origin,'原創');
    assert.deepEqual(plain(move.members),members);
    assert.ok(members.every(name=>rosterNames.includes(name)));
    assert.equal(move.desc,desc);
    assert.ok(!world.combos.some(c=>c.id===id||c.name===name));
  }
  if(page==='index.html'){
    const select=app.get('#teamSelect');select.value='rival';
    app.dispatch('change',select,{},select);
    const filter=app.node('','');filter.dataset={filter:'射門'};
    filter.closest=selector=>selector==='[data-filter]'?filter:null;
    app.dispatch('click',filter);
    const html=app.get('#combos').innerHTML;
    for(const [id,name] of combos)assert.ok(html.includes(name),name+' appears in shooting combinations');
  }
  let overlay;
  app.sandbox.document.body.appendChild=node=>{overlay=node;};
  for(const player of ['李昊','克拉里奧','虎丸','雪村','崔昌秀','艾德卡','加塞爾','不動']){
    const trigger=app.node(page==='index.html'?'team':'match-b',player);
    assert.ok(PlayerDirectory.openProfile(team,player,trigger));
    const panel=overlay.querySelector('.player-directory-drawer');
    const clickTab=tabName=>{
      const tab=app.node('','');tab.dataset={playerDirectoryTab:tabName};
      tab.closest=s=>s==='[data-player-directory-tab]'?tab:null;
      app.dispatch('click',tab,{},overlay);
    };
    clickTab('personal');
    for(const [owner,name,type,desc] of solo.filter(m=>m[0]===player)){
      assert.ok(panel.innerHTML.includes('<strong>'+name+'</strong><span data-label-kind="'+type+'">'+type+'</span>'));
      assert.ok(panel.innerHTML.includes(desc));
    }
    clickTab('combo');
    for(const [id,name,members] of combos.filter(m=>m[2].includes(player))){
      const move=team.combos.find(m=>m.id===id);
      assert.ok(panel.innerHTML.includes('<strong>'+name+'</strong><span data-label-kind="射門">射門</span>'));
      assert.ok(panel.innerHTML.includes(ComboNames.description(move,team)));
    }
    assert.ok(!overlay.hidden);
    PlayerDirectory.closeProfile();
  }
  assert.ok(read('dist/'+page).includes('rival-upgrade.js?v=60'));
}
console.log('World United: four solo skills and four shooting combinations verified on both pages.');
