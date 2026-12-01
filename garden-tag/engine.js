'use strict';
const Garden = (() => {
  const scale=1, width=960*scale, height=600*scale;
  const bounds = {left:82*scale, right:878*scale, top:106*scale, bottom:505*scale};
  const beds = [[284,263,83,64],[658,240,83,61],[489,411,83,61]].map(bed=>bed.map(n=>n*scale));
  const starts = [[160,190],[477,165],[800,180],[758,435],[365,470],[170,376]].map(point=>point.map(n=>n*scale));
  const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
  const pick = items => items[Math.floor(Math.random()*items.length)];
  const inside = (x,y) => beds.some(([cx,cy,rx,ry]) => ((x-cx)/rx)**2+((y-cy)/ry)**2 < 1);
  const nodes = [];
  for (let y=bounds.top;y<=bounds.bottom;y+=54) {
    for (let x=bounds.left;x<=bounds.right;x+=54) if (!inside(x,y)) nodes.push({x,y});
  }
  function clear(a,b) {
    return beds.every(([x,y,rx,ry]) => {
      const ax=(a.x-x)/rx, ay=(a.y-y)/ry, dx=(b.x-a.x)/rx, dy=(b.y-a.y)/ry;
      const t=Math.max(0,Math.min(1,-(ax*dx+ay*dy)/(dx*dx+dy*dy || 1)));
      return (ax+t*dx)**2+(ay+t*dy)**2 >= 1;
    });
  }
  const gates=beds.flatMap(([x,y,rx,ry])=>Array.from({length:12},(_,i)=>{
    const angle=i*Math.PI/6;
    return {x:x+1.09*rx*Math.cos(angle),y:y+1.09*ry*Math.sin(angle)};
  }));
  const paths=gates.map((a,i)=>gates.map((b,j)=>i===j?0:clear(a,b)?distance(a,b):Infinity));
  for(let k=0;k<gates.length;k++) for(let i=0;i<gates.length;i++) for(let j=0;j<gates.length;j++)
    paths[i][j]=Math.min(paths[i][j],paths[i][k]+paths[k][j]);
  function waypoint(a,b) {
    if(clear(a,b)) return b;
    let best=Infinity, via=a;
    const exits=gates.map((g,i)=>clear(g,b)?{i,d:distance(g,b)}:null).filter(Boolean);
    gates.forEach((g,i)=>{
      if(distance(a,g)<2 || !clear(a,g)) return;
      for(const exit of exits){
        const cost=distance(a,g)+paths[i][exit.i]+exit.d;
        if(cost<best){best=cost; via=g;}
      }
    });
    return via;
  }
  function move(p,dx,dy,amount) {
    const scale=amount/Math.max(1,Math.hypot(dx,dy));
    const x=Math.min(bounds.right,Math.max(bounds.left,p.x+dx*scale));
    const y=Math.min(bounds.bottom,Math.max(bounds.top,p.y+dy*scale));
    if(!inside(x,p.y)) p.x=x;
    if(!inside(p.x,y)) p.y=y;
  }
  function create(player, starter=pick([0,1,2,3,4,5])) {
    return {player,it:starter,remaining:600,previous:-1,shield:0,grace:0,
      actors:starts.map(([x,y],id)=>({x,y,id,score:0,think:0,goal:null,via:null}))};
  }
  function allowed(s,p) {return p.id!==s.it && !(p.id===s.previous && s.shield>0);}
  function decide(s,p){
    const hunter=s.actors[s.it];
    if(p===hunter){
      const candidates=s.actors.filter(q=>allowed(s,q)).sort((a,b)=>distance(p,a)-distance(p,b));
      p.goal=candidates[0];
    }else if(distance(p,hunter)<220){
      let best=-Infinity;
      for(const n of nodes){
        const d=distance(p,n);
        if(d<45 || d>155 || !clear(p,n)) continue;
        const edge=Math.min(n.x-bounds.left,bounds.right-n.x,n.y-bounds.top,bounds.bottom-n.y);
        const value=distance(n,hunter)+Math.min(55,edge)*.65+Math.random()*18;
        if(value>best){best=value;p.goal=n;}
      }
    }else if(!p.goal || p.goal.id!==undefined || distance(p,p.goal)<20){
      p.goal=pick(nodes);
    }
    p.via=waypoint(p,p.goal || pick(nodes));
    p.think=.15+Math.random()*.09;
  }
  function step(s,dt,input){
    s.remaining=Math.max(0,s.remaining-dt);
    if(!s.remaining) return;
    s.shield-=dt;s.grace-=dt;
    for(const p of s.actors){
      const speed=p.id===s.it?112:84;
      if(p.id===s.player) move(p,input.x,input.y,speed*dt);
      else{
        p.think-=dt;
        if(p.think<=0) decide(s,p);
        const dx=p.via.x-p.x,dy=p.via.y-p.y;
        move(p,dx,dy,Math.min(Math.hypot(dx,dy),speed*dt));
      }
    }
    if(s.grace>0) return;
    const hunter=s.actors[s.it];
    const caught=s.actors.find(q=>allowed(s,q)&&distance(hunter,q)<23);
    if(caught){
      caught.score++;
      s.previous=s.it;s.it=caught.id;s.shield=2.5;s.grace=.45;
      for(const p of s.actors){p.think=0;p.goal=null;}
    }
  }
  function result(s){
    const scores=s.actors.map(p=>p.score);
    const lowest=Math.min(...scores),highest=Math.max(...scores);
    return {winners:s.actors.filter(p=>p.score===lowest).map(p=>p.id),
      next:pick(s.actors.filter(p=>p.score===highest)).id};
  }
  return {create,step,result,width,height,scale};
})();
