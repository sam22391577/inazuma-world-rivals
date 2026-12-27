/* One team workspace for Japan, the world selection and all World Cup opponents. */
(() => {
  'use strict';
  const $=selector=>document.querySelector(selector);
  const esc=value=>String(value??'').replace(/[&<>'"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
  const clone=value=>JSON.parse(JSON.stringify(value));
  const teamKeys=['world','rival',...(window.LATEST_OPPONENT_KEYS||[])];
  const teamGroups=[['代表隊',['world','rival']],...(window.OPPONENT_TEAM_GROUPS||[])
    .map(([label,keys])=>[label,keys.filter(key=>key!=='world'&&key!=='rival')])
    .filter(([,keys])=>keys.length)];
  const labels={world:'閃電日本',rival:'世界聯合選拔隊'};
  const definition=key=>TEAM_DATA[key];
  const labelFor=key=>labels[key]||definition(key).label||key;
  const optionLabel=key=>key==='world'?'閃電日本｜世界代表隊':labelFor(key);
  const read=key=>{try{return localStorage.getItem(key)}catch(_){return null}};
  const write=(key,value)=>{try{localStorage.setItem(key,value)}catch(_){/* Keep the current session usable when storage is unavailable. */}};
  const readJSON=key=>{try{return JSON.parse(read(key))}catch(_){return null}};
  const requested=new URL(window.location.href).searchParams.get('team');
  const lastTeam=read('inazuma-selected-team-v1');
  let teamKey=teamKeys.includes(requested)?requested:teamKeys.includes(lastTeam)?lastTeam:'world';
  let roster,forms,combos,tactics,players,state,toastTimer,comboSearch='';
  const stateKey=()=>teamKey==='world'?'inazuma-team-world-v1':teamKey==='rival'?'inazuma-rivals-v1':`inazuma-opponent-${teamKey}-v1`;
  const teamLabel=()=>labelFor(teamKey);
  const active=()=>state.lines.flat();
  const ready=items=>{const field=new Set(active());return items.filter(move=>move.members.every(name=>field.has(name)))};

  function applyDefinition(){
    const data=definition(teamKey);
    ({roster,formations:forms,combos,tactics}=data);
    players=Object.fromEntries(roster.map(([name,pos,encoded])=>[name,{name,pos,skills:encoded.split(',').filter(Boolean).map(value=>{
      const [skill,type]=value.split(':');return {name:skill,type,desc:data.skillDetails?.[name]?.[skill]||''};
    })}]));
  }

  function save(){
    write(stateKey(),JSON.stringify({...state,formationName:forms[state.fi]?.name||null}));
    write('inazuma-selected-team-v1',teamKey);
    if(teamKey!=='world')write('inazuma-opponent-team-v1',teamKey);
  }

  function restoreState(){
    state={fi:0,lines:clone(forms[0].lines),selected:forms[0].lines[0][0],swap:null,highlight:[],chosen:null,tactic:null,st:'solo',filter:'all',view:'formation',moveView:'combo'};
    let saved=readJSON(stateKey());
    if(!saved&&teamKey==='world'){
      const legacy=readJSON('inazuma-tactics-v1');
      if(legacy)saved={...legacy,fi:legacy.formation,chosen:legacy.chosenCombo,st:legacy.skillTab};
    }
    const formation=saved&&forms[saved.fi];
    const compatibleSave=formation&&saved.formationName===formation.name;
    const aliases=definition(teamKey).nameAliases||{},rename=name=>aliases[name]||name;
    const savedLines=Array.isArray(saved?.lines)?saved.lines.map(row=>Array.isArray(row)?row.map(rename):row):saved?.lines;
    const lines=compatibleSave&&LineupTools.reconcile(savedLines,roster,formation);
    if(lines){
      const selected=LineupTools.currentName(rename(saved.selected),roster);
      const filter=saved.filter==='原作'?'original':saved.filter==='ready'?'all':saved.filter;
      state={...state,fi:Number(saved.fi),lines,selected:players[selected]?selected:lines[0][0],
        highlight:Array.isArray(saved.highlight)?saved.highlight.map(name=>LineupTools.currentName(rename(name),roster)).filter(name=>players[name]):[],
        chosen:saved.chosen||null,tactic:tactics.some(item=>item.name===saved.tactic)?saved.tactic:null,st:saved.st==='combo'?'combo':'solo',
        filter:['all','original','custom','射門','進攻','防守','搶球','守門'].includes(filter)?filter:'all',
        view:['formation','players','moves'].includes(saved.view)?saved.view:'formation',
        moveView:['combo','tactic'].includes(saved.moveView)?saved.moveView:'combo'};
    }
    if(state.chosen){
      const move=combos.find(item=>(item.id||item.name)===state.chosen||item.name===state.chosen);
      state.chosen=move?(move.id||move.name):null;
      if(!move)state.highlight=[];
    }
    if(state.tactic){
      state.highlight=[];
      state.chosen=null;
      state.selected=null;
    }
    save();
  }

  function toast(message){
    $('#toast').textContent=message;$('#toast').classList.add('show');
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2600);
  }

  function registerTeam(){
    PlayerSkills.register('team',{title:teamLabel(),teamData:()=>definition(teamKey),players,combos,tactics,expandedDescriptions:true,
      getLines:()=>state.lines,quickExchange:startQuickSwap});
    LineupTools.register('team',{title:teamLabel(),roster:roster.map(row=>row[0]),getLines:()=>state.lines,notify:toast,
      commit(next,pairs){state.lines=next;state.selected=pairs[0][1];clearSelection();save();render();toast('已完成 '+pairs.length+' 組交換')}});
  }

  function updateURL(push=false){
    const url=new URL(window.location.href);url.searchParams.set('team',teamKey);
    window.history[push?'pushState':'replaceState']({team:teamKey},'',url.href);
  }

  function renderOverview(){
    const data=definition(teamKey);
    $('#teamSelect').innerHTML=teamGroups.map(([label,keys])=>`<optgroup label="${esc(label)}">${keys.map(key=>`<option value="${esc(key)}">${esc(optionLabel(key))}</option>`).join('')}</optgroup>`).join('');
    $('#teamSelect').value=teamKey;
    $('#pageSubtitle').textContent=`${teamKeys.length} 支隊伍 · 選擇隊伍後查看陣型、球員與招式`;
    $('#activeTeamName').textContent=teamLabel();
    document.title=teamLabel()+'｜隊伍戰術模擬器';
    $('#teamProfile').innerHTML=(data.profileTags||[data.focus,data.ratio]).filter(Boolean).map(value=>`<span>${esc(value)}</span>`).join('');
    $('#teamIntro').textContent=data.intro||'查看此隊的完整名單、陣型、必殺技與必殺戰術。';
    const strength=data.strength||'',weakness=data.weakness||'';
    $('#teamStrength').textContent=strength;
    $('#teamWeakness').textContent=weakness;
    $('#teamStrengthBlock').hidden=!strength;
    $('#teamWeaknessBlock').hidden=!weakness;
    $('#teamTraits').hidden=!(strength||weakness);
    window.JapanMatchups.render($('#japanMatchup'),teamKey,definition('world'));
    const root=$('#playersPanelRoot');
    PlayerDirectory.mount(root,data,{heading:teamLabel()+'球員',description:`共 ${data.playerProfiles?.length||0} 名，依位置篩選後點擊查看能力與必殺技。`,countLabel:`${data.playerProfiles?.length||0} 人`,headingId:'teamPlayerDirectoryHeading',scope:'team-directory',open:true,embedded:true});
  }

  function switchTeam(key,{updateHistory=true}={}){
    if(!teamKeys.includes(key)||key===teamKey)return;
    save();PlayerSkills.close();PlayerDirectory.unmount($('#playersPanelRoot'),{clear:true});
    teamKey=key;comboSearch='';applyDefinition();restoreState();registerTeam();renderOverview();render();
    if(updateHistory)updateURL(true);
    toast(teamLabel()+'已載入');
  }

  function clearSelection(){state.swap=null;state.highlight=[];state.chosen=null;state.tactic=null}
  function playerButton(name,slot,tacticOrder=0,fieldCard=false){
    const classes=['player'];
    if(state.highlight.includes(name))classes.push('involved');else if(state.selected===name)classes.push('selected');
    if(state.swap===name)classes.push('swap');
    if(state.swap&&state.swap!==name){classes.push('exchange-candidate');if(players[state.swap]?.pos===players[name]?.pos)classes.push('exchange-recommended')}
    const label=state.swap&&state.swap!==name?`以 ${name} 交換 ${state.swap}`:`${name} ${players[name].pos}`;
    const button=`<button type="button" class="${classes.join(' ')}" data-player="${esc(name)}" ${LineupTools.attrs('team',name)} aria-label="${esc(label)}" aria-haspopup="dialog">${LineupTools.handle()}${PlayerPortraits.html(name)}<span class="pname">${esc(name)}</span><span class="prole" data-label-role="${esc(players[name].pos)}">${esc(players[name].pos)}</span>${tacticOrder?`<span class="tactic-order" aria-label="戰術核心第 ${tacticOrder} 位">${tacticOrder}</span>`:state.highlight.includes(name)?'<span class="star">★</span>':''}</button>`;
    if(!fieldCard)return button;
    const style=slot?` style="left:${slot[0]}%;top:${slot[1]}%"`:'';
    const quickLabel=state.swap===name?`取消交換 ${name}`:`快速交換 ${name}`;
    return `<div class="player-slot${state.swap===name?' quick-source':''}"${style}>${button}<button type="button" class="quick-swap-trigger" data-quick-swap="${esc(name)}" aria-label="${esc(quickLabel)}" title="${esc(quickLabel)}">↔</button></div>`;
  }

  function startQuickSwap(name){
    if(!players[name]||!active().includes(name))return false;
    PlayerSkills.close();
    if(state.swap===name){state.swap=null;save();render();toast('已取消快速交換');return true}
    state.swap=name;state.selected=name;state.highlight=[];state.chosen=null;state.tactic=null;
    save();render();toast(`已選擇 ${name}，請點選交換對象`);
    requestAnimationFrame(()=>$('#bench .exchange-recommended,#bench .exchange-candidate')?.focus());
    return true;
  }

  function finishQuickSwap(name){
    const previous=state.swap;if(!previous||!players[name])return false;
    if(previous===name){state.swap=null;save();render();toast('已取消快速交換');return true}
    state.lines=state.lines.map(row=>row.map(value=>value===previous?name:value===name?previous:value));
    state.selected=name;clearSelection();save();render();toast(`已將 ${previous} 與 ${name} 交換`);return true;
  }

  function baseSlots(formation){
    const field=active();if(formation.slots?.length===field.length)return formation.slots.map(slot=>[Number(slot[0]),Number(slot[1])]);
    const slots=[];state.lines.forEach((row,ri)=>row.forEach((_,ci)=>slots.push([100*(ci+1)/(row.length+1),ri===state.lines.length-1?92:8+76*ri/(state.lines.length-1)])));
    return slots;
  }

  function activateTactic(item){
    if(!item){
      state.tactic=null;state.highlight=[];state.chosen=null;state.swap=null;
      save();render();return;
    }
    state.tactic=item.name;state.highlight=[];state.selected=null;state.chosen=null;state.swap=null;state.view='formation';
    save();render();toast(`已選擇「${item.name}」，目前陣型保持不變`);
    const pitch=$('#lines')?.closest('.pitch');if(pitch)requestAnimationFrame(()=>{
      const rect=pitch.getBoundingClientRect(),top=Math.max(0,window.scrollY+rect.top+rect.height/2-window.innerHeight/2);
      const root=document.documentElement,previous=root.style.scrollBehavior;root.style.scrollBehavior='auto';window.scrollTo(0,top);root.style.scrollBehavior=previous;
    });
  }

  function chooseTactic(name){
    const item=tactics.find(tactic=>tactic.name===name);if(!item){activateTactic(null);return}
    const missing=item.members.filter(player=>!active().includes(player));
    if(missing.length&&!LineupTools.autoExchange('team',item.members)){render();return}
    activateTactic(item);
  }

  function selectPlayer(name){
    if(!players[name])return;
    if(state.swap){finishQuickSwap(name);return}
    const keepTactic=!!state.tactic&&!state.swap;
    state.selected=name;if(keepTactic)state.swap=null;else clearSelection();save();render();
  }

  function setFormation(index){
    if(!forms[index])return;
    state.fi=index;state.lines=clone(forms[index].lines);state.selected=state.lines[0][0];
    clearSelection();save();render();toast('已切換為'+forms[index].name+'陣型');
  }

  function applyCombo(index){
    const move=combos[index];if(!move)return;
    const unavailable=move.members.filter(name=>!players[name]);
    if(unavailable.length){toast(`「${move.name}」尚缺 ${window.ComboNames.members(unavailable,definition(teamKey),'、')}，目前僅顯示原作資料`);return}
    const missing=move.members.filter(name=>!active().includes(name));
    if(missing.length){
      const next=clone(state.lines),protectedNames=new Set(move.members),used=new Set();
      for(const incoming of missing){
        const candidates=[];
        for(let ri=0;ri<next.length;ri++)for(let ci=0;ci<next[ri].length;ci++){
          const old=next[ri][ci],key=ri+'-'+ci;
          if(protectedNames.has(old)||used.has(key))continue;
          const keeper=ri===next.length-1,ratio=ri/(next.length-1);
          let score=players[old].pos===players[incoming].pos?100:0;
          if(players[incoming].pos==='GK')score+=keeper?160:-300;else if(keeper)score-=260;
          if(players[incoming].pos==='FW')score+=(1-ratio)*22;
          if(players[incoming].pos==='DF')score+=ratio*20;
          candidates.push({ri,ci,key,score});
        }
        candidates.sort((a,b)=>b.score-a.score);
        if(candidates[0]){next[candidates[0].ri][candidates[0].ci]=incoming;used.add(candidates[0].key)}
      }
      state.lines=next;
    }
    state.highlight=[...move.members];state.selected=move.members[0];state.chosen=move.id||move.name;state.tactic=null;state.swap=null;
    state.view='formation';save();render();toast(missing.length?`已換上 ${missing.join('、')}，可施展「${move.name}」`:`已標示「${move.name}」的施放成員`);
    const panel=$('#formationPanel');if(panel)requestAnimationFrame(()=>panel.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}));
  }

  const original=move=>move.origin==='原作'||move.origin==='原作改編'||move.group==='原作';
  const displayType=move=>window.LabelColors?.moveType(move,definition(teamKey))||move.type;
  const tag=type=>`<span class="tag ${esc(type)}" data-label-kind="${esc(type)}">${esc(type)}</span>`;
  function render(){
    const formation=forms[state.fi],field=active(),fieldSet=new Set(field);
    const selectedTactic=tactics.find(item=>item.name===state.tactic)||null;
    document.querySelectorAll('[data-view]').forEach(button=>button.setAttribute('aria-selected',String(button.dataset.view===state.view)));
    document.querySelectorAll('[data-panel]').forEach(panel=>panel.hidden=panel.dataset.panel!==state.view);
    document.querySelectorAll('[data-move-view]').forEach(button=>button.setAttribute('aria-selected',String(button.dataset.moveView===state.moveView)));
    document.querySelectorAll('[data-move-panel]').forEach(panel=>panel.hidden=panel.dataset.movePanel!==state.moveView);
    $('#mForm').textContent=(formation.category?formation.category+'｜':'')+formation.name+' '+formation.shape;
    $('#formName').textContent=formation.name.endsWith('陣')?formation.name:formation.name+'陣型';$('#shape').textContent=formation.shape;
    const formationFacts=[['打法',formation.style||formation.note],['強項',formation.strengths],['弱點',formation.weaknesses]].filter(([,value])=>value);
    const formationNotes=[$('#formationNote'),$('#formationNoteMobile')];
    if(formationFacts.length){
      const markup=`<span class="formation-note-grid">${formationFacts.map(([label,value])=>`<span class="formation-note-item"><strong>${esc(label)}</strong><span>${esc(value)}</span></span>`).join('')}</span>`;
      formationNotes.forEach(note=>{note.innerHTML=markup;note.hidden=false});
    }else formationNotes.forEach(note=>{note.textContent='';note.hidden=true});
    $('#forms').innerHTML=forms.map((item,index)=>`<button type="button" class="pill ${index===state.fi?'active':''}" data-form="${index}" aria-pressed="${index===state.fi}">${item.category?`<span class="pill-category">${esc(item.category.replace('型',''))}</span>`:''}${esc(item.name)}</button>`).join('');
    $('#formationTacticSelect').innerHTML='<option value="">選擇必殺戰術</option>'+tactics.map(item=>`<option value="${esc(item.name)}">${esc(item.name)} · ${esc(item.type)}</option>`).join('');
    $('#formationTacticSelect').value=selectedTactic?.name||'';
    $('#tacticBoardSummary').innerHTML=selectedTactic?`<span><strong>${esc(selectedTactic.name)}｜${esc(selectedTactic.type)}</strong><br>${esc(selectedTactic.desc||'尚無戰術說明')}</span>`:'選擇戰術後，系統會在需要時自動換入必要球員。';
    const slots=formation.slots?.length===field.length?formation.slots:null;let slotIndex=0;
    $('#lines').classList.toggle('custom-layout',!!slots);
    $('#lines').classList.toggle('quick-exchange',!!state.swap);
    $('#lines').innerHTML=state.lines.map(row=>`<div class="row">${row.map(name=>playerButton(name,slots?slots[slotIndex++]:null,0,true)).join('')}</div>`).join('');
    const rosterOrder=new Map(roster.map((row,index)=>[row[0],index]));
    const bench=roster.map(row=>row[0]).filter(name=>!fieldSet.has(name)).sort((a,b)=>state.swap?Number(players[b].pos===players[state.swap]?.pos)-Number(players[a].pos===players[state.swap]?.pos)||rosterOrder.get(a)-rosterOrder.get(b):rosterOrder.get(a)-rosterOrder.get(b));
    $('#bench').innerHTML=bench.map(name=>playerButton(name)).join('');$('#benchCount').textContent=bench.length+' 人';
    $('#bench').classList.toggle('quick-exchange',!!state.swap);
    $('#swapbar').classList.toggle('show',!!state.swap);$('#swaptext').innerHTML=state.swap?`<strong>已選擇 ${esc(state.swap)}</strong><span>同位置球員已排在前面；點選場上或替補球員立即交換。</span>`:'';
    $('#clear').hidden=!state.highlight.length;$('#clear').disabled=!state.highlight.length;
    $('#comboCount').textContent=`共 ${combos.length} 招`;
    $('#tacticCount').textContent=`共 ${tactics.length} 組`;
    $('#tactics').innerHTML=TechniqueInfo.tactics(tactics,state.lines);
    TechniqueInfo.readyTactics('rivalReadyTactics',tactics,state.lines,{teamId:'team',selectedName:state.tactic,onSelect:activateTactic});
    $('#comboSearch').value=comboSearch;
    document.querySelectorAll('[data-filter]').forEach(button=>{
      const selected=button.dataset.filter===state.filter;button.classList.toggle('active',selected);button.setAttribute('aria-pressed',String(selected));
    });
    const query=comboSearch.trim().toLocaleLowerCase('zh-Hant');
    const shown=combos.map((move,index)=>({move,index})).filter(({move})=>(state.filter==='all'||state.filter==='original'&&original(move)||state.filter==='custom'&&!original(move)||displayType(move)===state.filter)&&(!query||[move.name,move.jp,move.work,...move.members,...move.members.map(name=>window.ComboNames.shortName(name,definition(teamKey)))].filter(Boolean).join(' ').toLocaleLowerCase('zh-Hant').includes(query)));
    $('#combos').innerHTML=shown.length?shown.map(({move,index})=>{
      const origin=move.origin==='原作改編'?'替代搭配':original(move)?(move.media==='遊戲'?'遊戲原作':'動畫原作'):'原創';
      const unavailable=move.members.filter(name=>!players[name]),available=!unavailable.length;
      return `<article class="combo ${state.chosen===(move.id||move.name)?'chosen':''} ${available?'':'combo-unavailable'}"><div class="combo-main"><div><span class="move-name">${esc(move.name)}</span><span class="sub">${origin} · ${move.members.length} 人 · ${esc(window.ComboNames.members(move.members,definition(teamKey)))}</span></div><div class="combo-status">${tag(displayType(move))}</div></div><details class="combo-details"><summary>招式說明</summary><p class="combo-description">${esc(window.ComboNames.description(move,definition(teamKey)))}</p>${move.jp?`<span class="sub" lang="ja">${esc(move.jp)}${move.work?' · '+esc(move.work):''}</span>`:''}${CanonCombos.note(move)}</details><button type="button" class="combo-apply" data-combo="${index}" ${available?'':'disabled aria-disabled="true"'}>${available?'套用至陣型':'尚缺 '+esc(window.ComboNames.members(unavailable,definition(teamKey),'、'))}</button></article>`;
    }).join(''):'<div class="empty">沒有符合條件的合體必殺技</div>';
  }

  document.addEventListener('click',event=>{
    const quick=event.target.closest('[data-quick-swap]');
    if(quick){event.preventDefault();event.stopImmediatePropagation();startQuickSwap(quick.dataset.quickSwap);return}
    if(state.swap){const candidate=event.target.closest('[data-lineup-team="team"][data-player]');if(candidate){event.preventDefault();event.stopImmediatePropagation();finishQuickSwap(candidate.dataset.player);return}}
  },true);
  document.addEventListener('click',event=>{
    if(event.composedPath().some(node=>node.matches?.('[data-player-directory-overlay]')))return;
    const matchupPlayer=event.target.closest('[data-japan-matchup-player]');
    if(matchupPlayer){
      PlayerDirectory.openProfile(definition('world'),matchupPlayer.dataset.japanMatchupPlayer,matchupPlayer);
      return;
    }
    const player=event.target.closest('[data-lineup-team="team"][data-player]');if(player){selectPlayer(player.dataset.player);return}
    const formation=event.target.closest('[data-form]');if(formation){setFormation(Number(formation.dataset.form));return}
    const combo=event.target.closest('[data-combo]');if(combo){applyCombo(Number(combo.dataset.combo));return}
    const view=event.target.closest('[data-view]');if(view){state.view=view.dataset.view;save();render();return}
    const moveView=event.target.closest('[data-move-view]');if(moveView){state.moveView=moveView.dataset.moveView;save();render();return}
    const skillTab=event.target.closest('[data-st]');if(skillTab){state.st=skillTab.dataset.st;render();return}
    const filter=event.target.closest('[data-filter]');if(filter){state.filter=filter.dataset.filter;save();render();return}
  });
  $('#cancelSwap').onclick=()=>{state.swap=null;render()};
  $('#clear').onclick=()=>{clearSelection();save();render()};
  $('#formationTacticSelect').addEventListener('change',event=>chooseTactic(event.target.value));
  $('#teamSelect').addEventListener('change',event=>switchTeam(event.target.value));
  $('#comboSearch').addEventListener('input',event=>{comboSearch=event.target.value;if(comboSearch.trim())state.filter='all';render()});
  window.addEventListener('popstate',()=>{const key=new URL(window.location.href).searchParams.get('team');switchTeam(teamKeys.includes(key)?key:'world',{updateHistory:false})});
  applyDefinition();restoreState();registerTeam();renderOverview();render();updateURL();
})();
