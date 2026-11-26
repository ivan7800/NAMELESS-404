const assert=require('node:assert/strict');
const E=require('../.testbuild/engine.js').NamelessEngine;
const {runCampaign,answers}=require('./campaign-route.cjs');
for(const choice of ['keep','free','replace']){
 const g=E.newGame();let puzzles=0,reloads=0;
 runCampaign(E,g,choice,(game,stage)=>{
  const view=game.puzzleView();
  if(view&&stage==='interaction'){
   const before=JSON.stringify(game.state());
   assert.equal(game.answerPuzzle(99),false);assert.equal(JSON.stringify(game.state()),before);
   assert.equal(game.answerPuzzle((answers[game.state().day][0]+1)%3),false);
   assert.equal(game.puzzleView().step,0);assert(!game.state().won);puzzles++;
  }
  const saved=JSON.parse(JSON.stringify(game.state()));
  assert(game.load(saved),'Reload at '+stage);reloads++;
  const old=JSON.stringify(game.state());saved.flags.changedExternally=true;
  assert.equal(JSON.stringify(game.state()),old,'Save aliases imported object');
  for(const flags of [null,[],true,'bad']){
   assert.equal(game.load({...saved,flags}),false);assert.equal(JSON.stringify(game.state()),old);
  }
 });
 assert.equal(puzzles,6);console.log(`PASS full campaign ${choice}: 7 days, 6 deductions, ${reloads} reloads, rejected saves preserve state`);
}

{const g=E.newGame(),old=E.initial();delete old.flags;old.version=4;assert(g.load(old));assert(g.state().flags);console.log("PASS legacy save without flags");}
