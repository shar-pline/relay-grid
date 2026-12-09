const assert=(condition,label)=>{if(!condition)throw Error(label)};
try {
  for(let turn=0;turn<6;turn++){
    start.click();
    assert(match.active,'start');
    tiles[match.round.path[0]].dispatchEvent(new KeyboardEvent('keydown',{key:match.round.path[0]%4===0?'ArrowRight':'ArrowLeft'}));
    assert(document.activeElement!==tiles[match.round.path[0]],'arrow focus');
    const route=match.round.solution.slice(1);
    tiles[route[0]].click();
    undo.click();
    assert(match.round.path.length===1,'undo');
    for(const tile of route)tiles[tile].click();
    assert(!match.active,'finish');
  }
  assert(start.textContent==='Play again','end of match');
  assert(byId('status').textContent.includes('Match tied'),'score');
  start.click();
  match.deadline=performance.now()-1;
  tiles[match.round.solution[1]].click();
  assert(!match.active && match.scores.every(value=>value===0),'restart and expired move');
  assert(byId('status').textContent.includes('Time expired'),'timeout');
  document.body.dataset.result='PASS';
}catch(error){document.body.dataset.result='FAIL '+error.message}
