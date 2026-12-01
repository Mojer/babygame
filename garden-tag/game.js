'use strict';
const names=['雙櫻桃','紫蘑菇','堅果','小殭屍','向日葵','豌豆射手'];
const files=['cherry','mushroom','nut','zombie','sunflower','pea'];
const colors=['#f9d0ba','#e8d7eb','#efdeb2','#d8e3c1','#fae5a4','#d9eaa9'];
const $=id=>document.getElementById(id);
const avatar=i=>Object.assign(new Image(),{src:'assets/'+files[i]+'.png',alt:''});
const input={x:0,y:0}, keys=new Set();
let selected=0,round=0,state,mode='lobby',nextStarter,last=0,pointer=null,origin;
const actors=[],scores=[];
const world=$('world');
world.style.setProperty('--scale',Garden.scale);
let mapWidth=0,mapHeight=0,viewWidth=0,viewHeight=0;
function sizeMap(){
  viewWidth=$('field').clientWidth;viewHeight=$('field').clientHeight;
  mapWidth=Math.max(viewWidth,viewHeight*1.5)*Garden.scale;mapHeight=mapWidth/1.5;
  $('game').style.setProperty('--scene-width',mapWidth+'px');
  $('game').style.setProperty('--scene-height',(mapHeight*1274/1024)+'px');
  world.style.width=mapWidth+'px';world.style.height=mapHeight+'px';
}
new ResizeObserver(sizeMap).observe($('field'));
names.forEach((name,i)=>{
  const choice=document.createElement('button');
  choice.className='choice';choice.style.setProperty('--wash',colors[i]);
  choice.append(avatar(i),name);
  choice.setAttribute('aria-pressed',String(i===selected));
  choice.onclick=()=>{
    $('choices').children[selected].setAttribute('aria-pressed','false');
    selected=i;choice.setAttribute('aria-pressed','true');
  };
  $('choices').append(choice);
  const actor=document.createElement('div'),label=document.createElement('b');
  actor.append(avatar(i),label);$('actors').append(actor);const dot=document.createElement('i');$('dots').append(dot);actors.push({actor,label,dot});
  const score=document.createElement('div'),title=document.createElement('em'),value=document.createElement('b');
  title.textContent=name;score.append(avatar(i),title,value);$('scores').append(score);
  scores.push({score,value});
});
function resetInput(){
  input.x=input.y=0;keys.clear();pointer=null;
  $('stick').style.left='';$('stick').style.top='';$('stick').style.bottom='';
  $('stick').firstElementChild.style.transform='';
}
function draw(){
  const player=state.actors[selected];
  const scroll=(fraction,size,view)=>Math.max(0,Math.min(size-view,fraction*size-view/2));
  const x=-scroll(player.x/Garden.width,mapWidth,viewWidth);
  const y=-scroll(player.y/Garden.height,mapHeight,viewHeight);
  world.style.transform='translate('+x+'px,'+y+'px)';
  $('game').style.setProperty('--scene-x',x+'px');
  $('game').style.setProperty('--scene-y',($('hud').offsetHeight+y-mapHeight*250/1024)+'px');
  const time=Math.ceil(state.remaining);
  $('timer').textContent=String(Math.floor(time/60)).padStart(2,'0')+':'+String(time%60).padStart(2,'0');
  for(const p of state.actors){
    const it=p.id===state.it,you=p.id===selected;
    const {actor,label,dot}=actors[p.id],{score,value}=scores[p.id];
    const visual=actors[p.id];
    const moving=visual.x!==undefined && Math.hypot(p.x-visual.x,p.y-visual.y)>.01;
    if(moving){
      const dx=p.x-visual.x,dy=p.y-visual.y;
      if(Math.abs(dx)>.02) visual.left=dx<0;
      const pose=Math.abs(dx)>Math.abs(dy)*1.05?'side':dy<0?'back':'front';
      if(visual.pose!==pose){
        actor.firstElementChild.src='assets/'+files[p.id]+(pose==='front'?'':'-'+pose)+'.png';
        visual.pose=pose;
      }
      actor.firstElementChild.style.scale=pose==='side' && visual.left?'-1 1':'1 1';
      actor.style.setProperty('--stride',it?'310ms':'410ms');
    }
    visual.x=p.x;visual.y=p.y;
    actor.className='actor'+(moving?' moving':'')+(it?' it':'')+(you?' you':'');
    actor.style.left=(p.x/Garden.width*100)+'%';actor.style.top=(p.y/Garden.height*100)+'%';
    dot.className=(it?'it ':'')+(you?'you':'');dot.style.left=actor.style.left;dot.style.top=actor.style.top;
    actor.style.zIndex=Math.round(p.y);
    label.textContent=[you?'玩家':'',it?'鬼':''].filter(Boolean).join(' · ');
    score.className='score'+(it?' it':'');value.textContent=p.score;
    score.setAttribute('aria-label',names[p.id]+'，'+p.score+' 分'+(it?'，鬼':''));
  }
}
function start(starter){
  gardenAudio.play(true);
  actors.forEach(v=>{v.x=undefined;v.pose="front";v.left=false;v.actor.firstElementChild.src='assets/'+files[actors.indexOf(v)]+'.png';v.actor.firstElementChild.style.scale='1';});
  state=Garden.create(selected,starter);round++;
  $('round').textContent='第 '+round+' 局';$('lobby').hidden=true;$('game').hidden=false;
  $('overlay').hidden=true;mode='play';$('game').classList.remove('paused');resetInput();last=performance.now();draw();
}
function dialog(title,message,action){
  resetInput();$('heading').textContent=title;$('message').textContent=message;
  $('action').textContent=action;$('ranking').replaceChildren();$('overlay').hidden=false;$('action').focus();
}
function pause(){
  if(mode!=='play') return;
  gardenAudio.stop();mode='pause';$('game').classList.add('paused');dialog('遊戲暫停','你是'+names[selected]+'，目前由'+names[state.it]+'當鬼。','繼續遊戲');
}
function finish(){
  const result=Garden.result(state);nextStarter=result.next;mode='result';gardenAudio.stop();gardenAudio.chime([72,76,79,84]);
  dialog('第 '+round+' 局結束',result.winners.map(i=>names[i]).join('、')+'獲勝！下一局由'+names[nextStarter]+'當鬼。','開始下一局');
  for(const p of [...state.actors].sort((a,b)=>a.score-b.score)){
    const row=document.createElement('li'), points=document.createElement('b');
    points.textContent=p.score+' 分';row.append(names[p.id]+(p.id===selected?'（玩家）':''),points);$('ranking').append(row);
  }
}
$('enter').onclick=()=>{
  $('home').hidden=true;$('lobby').hidden=false;$('choices').children[selected].focus();
};
$('back').onclick=()=>{
  $('lobby').hidden=true;$('home').hidden=false;$('enter').focus();
};
$('start').onclick=()=>{round=0;start();};
$('pause').onclick=pause;
$('action').onclick=()=>{
  if(mode==='result') start(nextStarter);
  else if(mode==='pause'){gardenAudio.play();mode='play';$('game').classList.remove('paused');$('overlay').hidden=true;last=performance.now();}
};
$('choose').onclick=()=>{mode='lobby';$('overlay').hidden=true;$('game').hidden=true;$('lobby').hidden=false;};
const field=$('field'),stick=$('stick');
field.onpointerdown=e=>{
  if(mode!=='play'||pointer!==null||e.button!==0) return;
  const box=field.getBoundingClientRect(), radius=stick.offsetWidth/2;
  pointer=e.pointerId;field.setPointerCapture(pointer);origin={x:e.clientX,y:e.clientY,radius};
  stick.style.left=(e.clientX-box.left-radius)+'px';stick.style.top=(e.clientY-box.top-radius)+'px';stick.style.bottom='auto';
};
field.onpointermove=e=>{
  if(e.pointerId!==pointer) return;
  const dx=e.clientX-origin.x,dy=e.clientY-origin.y,r=origin.radius*.62;
  const length=Math.max(r,Math.hypot(dx,dy));
  input.x=dx/length;input.y=dy/length;
  stick.firstElementChild.style.transform='translate('+input.x*r+'px,'+input.y*r+'px)';
};
field.onpointerup=field.onpointercancel=field.onlostpointercapture=e=>{if(e.pointerId===pointer) resetInput();};
window.addEventListener('keydown',e=>{
  if(mode==='play'&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
    keys.add(e.key);e.preventDefault();
  }else if(e.key==='Escape') pause();
});
window.addEventListener('keyup',e=>keys.delete(e.key));
document.addEventListener('visibilitychange',()=>{if(document.hidden) pause();});
window.addEventListener('blur',pause);
function frame(now){
  if(mode==='play'){
    const elapsed=Math.max(0,(now-last)/1000);
    let dt=Math.min(.2,elapsed);
    state.remaining=Math.max(0,state.remaining-(elapsed-dt));
    const control=pointer!==null?input:{x:Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft')),y:Number(keys.has('ArrowDown'))-Number(keys.has('ArrowUp'))};
    const previousGhost=state.it;
    while(dt>0){const step=Math.min(dt,1/60);Garden.step(state,step,control);dt-=step;}
    if(previousGhost!==state.it) gardenAudio.chime([79,86]);
    draw();if(state.remaining<=0) finish();
  }
  last=now;requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

$('sound').onclick=()=>{
  const muted=gardenAudio.toggle();
  $('sound').textContent=muted?'♪×':'♫';
  $('sound').setAttribute('aria-pressed',String(muted));
};
