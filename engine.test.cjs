const {test}=require('node:test');
const assert=require('node:assert/strict');
const Relay=require('./engine.js');
for (let round=0;round<3;round++) {
  for (let player=0;player<2;player++) {
    test('solvable round '+(round+1)+' for player '+(player+1),()=>{
      const board=Relay.makeRound(round,player);
      const moves=board.solution.slice(1).map(tile=>Relay.move(board,tile));
      assert.equal(moves.pop(),'won');
      assert.ok(moves.every(move=>move==='ok'));
    });
  }
}
test('blocks row wrapping, invalid indices, revisits and early exit',()=>{
  const board={path:[3],relays:[7],exit:2};
  assert.equal(Relay.move(board,4),'adjacent');
  assert.equal(Relay.move(board,19),'adjacent');
  assert.equal(Relay.move(board,3),'visited');
  assert.equal(Relay.move(board,2),'relay');
  assert.deepEqual(board.path,[3]);
});
test('undo returns to the prior tile and preserves start',()=>{
  const board=Relay.makeRound(0,0);
  Relay.move(board,1);
  Relay.undo(board);
  Relay.undo(board);
  assert.deepEqual(board.path,[0]);
});
