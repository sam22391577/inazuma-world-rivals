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
