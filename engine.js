const Relay = (() => {
  const routes = [
    [0,1,5,6,10,11,15],
    [4,0,1,2,6,5,9,10,14,15],
    [12,8,4,5,1,2,3,7,6,10,14,15]
  ];
  const relayIndices = [[2,4],[2,4,7],[2,5,8,10]];
  function makeRound(round, player) {
    // A 180-degree rotation preserves all route lengths and adjacency.
    const route = routes[round].map(tile => player ? 15-tile : tile);
    return {
      start:route[0], exit:route.at(-1),
      relays:relayIndices[round].map(index => route[index]),
      path:[route[0]], solution:route
    };
  }
  function move(round, tile) {
    const last = round.path.at(-1);
    if (round.path.includes(tile)) return 'visited';
    if (!Number.isInteger(tile) || tile < 0 || tile >= 16) return 'adjacent';
    const distance = Math.abs(Math.floor(last/4)-Math.floor(tile/4))+Math.abs(last%4-tile%4);
    if (distance !== 1) return 'adjacent';
    if (tile === round.exit && !round.relays.every(relay => round.path.includes(relay))) return 'relay';
    round.path.push(tile);
    return tile === round.exit ? 'won' : 'ok';
  }
  function undo(round) {
    if (round.path.length > 1) round.path.pop();
  }
  return {makeRound, move, undo};
})();
if (typeof module !== 'undefined') module.exports=Relay;
