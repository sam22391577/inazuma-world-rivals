/* Display-only taxonomy: preserve all roster, move types and lineup rules. */
(() => {
  'use strict';
  const moveKinds=Object.freeze(['射門','防守','進攻','搶球','守門']);
  const roles=Object.freeze(['FW','MF','DF','GK']);
  const roleOf=(team,name)=>team?.roster?.find(row=>row[0]===name)?.[1]||team?.playerProfiles?.find(p=>p.name===name)?.role;
  // For the current rosters, all defensive solo moves by a keeper and all
  // defensive combinations featuring a keeper are goalkeeping techniques.
  // Shooting/dribbling/stealing techniques of keepers keep their own type.
  function moveType(move,team,playerName){
    const type=move?.type;
    if(type!=='防守')return type;
    const members=Array.isArray(move.members)?move.members:playerName?[playerName]:[];
    return members.some(name=>roleOf(team,name)==='GK')?'守門':type;
  }
  window.LabelColors=Object.freeze({moveKinds,roles,moveType,roleOf});
})();

/* Combination skill labels only: display short names without changing roster keys. */
(() => {
  'use strict';
  const aliases=new Map([
    ['菲・魯恩','菲'],['雨宮太陽','太陽'],['砂木沼治','砂木沼'],
    ['錦龍馬','錦'],['空宮征','空宮']
  ]);
  const preferred=name=>aliases.get(name)||name.split(/[・·]/).filter(Boolean).at(-1)||name;
  const rosterNames=team=>((Array.isArray(team)?team:team?.roster)||[]).map(row=>Array.isArray(row)?row[0]:row).filter(name=>typeof name==='string');
  function shortName(name,team){
    const label=preferred(name);
    return rosterNames(team).some(other=>other!==name&&(other===label||preferred(other)===label))?name:label;
  }
  function members(names,team,separator='＋'){
    return names.map(name=>shortName(name,team)).join(separator);
  }
  function description(move,team){
    if(typeof move.desc!=='string')return move.desc;
    const substitutions=new Map();
    for(const name of move.members||[]){
      const label=shortName(name,team);
      if(label!==name)substitutions.set(name,label);
      const full=team?.playerProfiles?.find(profile=>profile.name===name)?.fullName;
      if(full&&full!==label)substitutions.set(full,label);
    }
    let result=move.desc;
    for(const [full,label] of [...substitutions].sort((a,b)=>b[0].length-a[0].length)){
      result=result.split(full).join(label);
    }
    return result;
  }
  window.ComboNames=Object.freeze({shortName,members,description});
})();
