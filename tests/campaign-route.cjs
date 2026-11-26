const answers={2:[0,1],3:[2,1],4:[1,0],5:[1,2],6:[0,1],7:[1,2]};
function solveDeductions(g){for(let i=0;i<2;i++){const p=g.puzzleView();if(p)g.answerPuzzle(answers[g.state().day][p.step]);}}
function runCampaign(E,g,choice='free',checkpoint=()=>{}){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 function go(mode,x,y){
  if(g.state().mode!==mode)g.swap();
  for(let n=0;n<500;n++){
   const s=g.state();
   if(mode==='rpg'&&s.px===x&&s.py===y)return;
   if(mode==='real'&&E.distance(s.rx,s.ry,x+.5,y+.5)<.29)return;
   const path=E.bfs(mode==='real'?E.realMap(s):E.rpgMap(s),mode==='real'?s.rx:s.px,mode==='real'?s.ry:s.py,x,y);
   assert(path.length>1,`No route day ${s.day} ${mode} to ${x},${y}`);
   const [ox,oy]=path[0],[tx,ty]=path[1],dx=tx-ox,dy=ty-oy;
   if(mode==='rpg'){g.move({'0,-1':'ArrowUp','1,0':'ArrowRight','0,1':'ArrowDown','-1,0':'ArrowLeft'}[`${dx},${dy}`]);}
   else {const dir={'0,-1':0,'1,0':1,'0,1':2,'-1,0':3}[`${dx},${dy}`];
    for(let turn=0;turn<4&&s.dir!==dir;turn++)g.move('ArrowRight');
    for(let step=0;step<4&&E.distance(s.rx,s.ry,tx+.5,ty+.5)>.28;step++)g.move('ArrowUp');}
  }
  throw Error('Movement exceeded guard');
 }
 const paths={1:[['rpg',4,3],['rpg',9,8],['real',13,2],['rpg',10,4],['real',10,9],['real',3,9]],
 2:[['real',3,3],['rpg',4,3],['real',12,3],['rpg',11,4],['real',11,9]],
 3:[['real',4,2],['rpg',3,4],['real',12,4],['rpg',10,6],['real',10,10]]};
 for(let day=1;day<=7;day++){
  assert(g.state().day===day,'Incorrect transition');
  for(const loc of paths[day]||[['real',4,3],['rpg',4,4],['real',12,3],['rpg',11,5],['real',11,10]]){
   go(...loc);g.interact();checkpoint(g,'interaction');solveDeductions(g);checkpoint(g,'resolved');
  }
  if(day===7){go('rpg',...{keep:[2,10],free:[8,10],replace:[12,7]}[choice]);g.interact();}
  go('rpg',13,10);assert(g.state().won,'Day did not complete '+day);checkpoint(g,'ending');
  if(day<7)for(let i=0;i<4;i++)g.interact();
 }
 assert(g.state().endingId===choice,'Wrong ending');return g.state();
}
module.exports={answers,solveDeductions,runCampaign};
