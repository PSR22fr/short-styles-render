// Crude MS-Paint comic drawing kit for "where does body fat go". Pure functions of their args.
import {ink,circ,oval,box,svg,text,ARM,ARM_LINES,clamp,lerp,TAU,rnd} from './lib2.js';
const K='#111', SW=5, FONT="'Comic Sans MS',Comic Sans MS,cursive", O={stroke:K,w:SW};
function mix(a,b,u){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],clamp(u,0,1))).toString(16).padStart(2,'0')).join('')}
function limb(c,pts,fill,w=16){c.save();c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=K;c.lineWidth=w+10;c.stroke();c.strokeStyle=fill;c.lineWidth=w;c.stroke();c.restore()}
function wob(c,x,y,r,o,seed=0){c.beginPath();for(let i=0;i<=16;i++){const a=i/16*TAU,rr=r*(1+.045*Math.sin(a*3+seed*1.7)+.03*Math.sin(a*5+seed*2.3));const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;i?c.lineTo(px,py):c.moveTo(px,py)}c.closePath();ink(c,o)}

const BG=['#FFFDF5','#EAF4FF','#FFF1E0','#EFF9EC','#F4EEFF','#FFF0F0'];
export function bg(c,t,id=1){
  const k=Math.abs(((id|0)-1)%BG.length);
  c.fillStyle=BG[k];c.fillRect(-300,-300,1700,2600);
  const col=['#CFE8FF','#FFE0B2','#D7F0C8','#E1D4FF'][k%4],j=n=>(rnd(n+id*17)-.5)*30;
  c.save();c.fillStyle=col;c.beginPath();
  c.moveTo(-90+j(1),170+j(2));c.lineTo(1180+j(3),230+j(4));c.lineTo(1130+j(5),1460+j(6));c.lineTo(-50+j(7),1400+j(8));c.closePath();c.fill();
  c.strokeStyle='rgba(0,0,0,.16)';c.lineWidth=6;c.stroke();c.restore();
  c.save();c.fillStyle='rgba(0,0,0,.05)';c.fillRect(-300,1480,1700,80);c.restore();
}

export function fat(c,{t=0}={}){
  c.save();c.translate(0,3*Math.sin(t*5));
  c.beginPath();
  c.moveTo(-95,-5);c.bezierCurveTo(-104,-52,-58,-72,-20,-58);
  c.bezierCurveTo(12,-80,62,-74,84,-40);c.bezierCurveTo(114,-30,118,18,88,42);
  c.bezierCurveTo(72,74,28,68,2,56);c.bezierCurveTo(-30,76,-78,66,-92,36);
  c.bezierCurveTo(-114,20,-114,10,-95,-5);c.closePath();
  ink(c,{fill:'#FFC83D',stroke:K,w:SW});
  oval(c,-38,-32,28,12,{fill:'#FFE38A'},-.5);
  oval(c,48,34,16,8,{fill:'#F2A922'},-.4);
  const bl=Math.sin(t*3)>0.93;
  for(const s of [-1,1]){
    if(bl){c.beginPath();c.moveTo(s*26-13,-12);c.lineTo(s*26+13,-12);ink(c,{stroke:K,w:6})}
    else{circ(c,s*26,-12,14,{fill:'#FFF',stroke:K,w:5});circ(c,s*26+4*Math.sin(t*2),-10,5,{fill:K})}
  }
  c.beginPath();c.moveTo(-18,24);c.quadraticCurveTo(0,40,20,22);ink(c,{stroke:K,w:6});
  c.beginPath();c.moveTo(-46,-40);c.quadraticCurveTo(-58,-32,-56,-20);ink(c,{stroke:'#B8860B',w:5});
  c.restore();
}

export function cell(c,{fill=.6,t=0}={}){
  const f=clamp(fill,0,1);
  wob(c,0,0,125,{fill:'#FFD9C9',stroke:K,w:SW},1);
  circ(c,0,0,112,{stroke:'#EFA898',w:4});
  const r=100*Math.cbrt(f);
  if(r>2){circ(c,0,0,r,{fill:'#FFD23F',stroke:K,w:4});
    oval(c,-r*.32,-r*.34,r*.28,r*.15,{fill:'#FFF3A8'},-.6);
    circ(c,r*.42+t*0,r*.30,Math.max(0,r*.07),{fill:'#FFF3A8'});}
  oval(c,-82,56,23,17,{fill:'#B06C9A',stroke:K,w:4},-.5);
  circ(c,-86,54,6,{fill:'#7E4A71'});
}

export function muscle(c,{burn=0,t=0}={}){
  const b=clamp(burn,0,1);
  svg(c,ARM,{fill:mix('#EE8A72','#FF4B2B',b),stroke:K,w:SW});
  const hl=['M-120,-80 C-70,-110,-10,-110,30,-84','M120,-140 C150,-130,175,-112,196,-86'];
  hl.forEach(d=>svg(c,d,{stroke:mix('#FFC0A8','#FFD2A8',b),w:14}));
  ARM_LINES.forEach((d,i)=>svg(c,d,{stroke:i===4?'#C25C42':K,w:i===4?7:SW}));
  // little veins
  c.save();c.strokeStyle=mix('#C65B48','#B52A12',b);c.lineWidth=5;c.lineCap='round';
  c.beginPath();c.moveTo(-60,-30);c.bezierCurveTo(-20,-50,10,-18,50,-38);c.moveTo(-30,60);c.bezierCurveTo(20,80,80,66,130,40);c.stroke();c.restore();
  if(b>0){
    c.save();c.globalAlpha=clamp(b*1.5,0,1);c.strokeStyle='#FF5722';c.lineWidth=8;c.lineCap='round';
    for(let i=0;i<4;i++){const x=-190+i*95;c.beginPath();c.moveTo(x,-210);for(let s=0;s<4;s++)c.quadraticCurveTo(x+18,-228-s*22,x,-246-s*22);c.stroke()}
    c.fillStyle='#FFB300';c.beginPath();c.moveTo(70,-150);c.quadraticCurveTo(120,-245,150,-140);c.quadraticCurveTo(105,-170,70,-150);c.fill();
    c.restore();
  }
  if(t){void t}
}

export function toilet(c){
  // pedestal + base
  c.beginPath();c.moveTo(18,150);c.lineTo(112,150);c.lineTo(132,244);c.lineTo(2,244);c.closePath();ink(c,{fill:'#D9EAF1',stroke:K,w:SW});
  box(c,66,252,180,24,10,{fill:'#C6DCE6',stroke:K,w:SW});
  // bowl side view
  c.beginPath();
  c.moveTo(-68,70);c.lineTo(172,70);
  c.bezierCurveTo(208,70,214,98,188,126);c.bezierCurveTo(170,154,132,174,84,182);
  c.bezierCurveTo(48,188,16,172,4,150);c.bezierCurveTo(-8,128,-38,120,-58,106);
  c.bezierCurveTo(-82,92,-86,76,-68,70);c.closePath();
  ink(c,{fill:'#F2FAFD',stroke:K,w:SW});
  c.beginPath();c.moveTo(-10,104);c.quadraticCurveTo(80,132,164,108);ink(c,{stroke:'#BFD8E2',w:6});
  // seat
  oval(c,52,66,130,22,{fill:'#FFFFFF',stroke:K,w:SW});
  oval(c,58,63,80,9,{fill:'#8FD0EC',stroke:K,w:4});
  // tank + lid
  box(c,-138,20,138,268,22,{fill:'#DCEBF2',stroke:K,w:SW});
  box(c,-138,-130,158,36,14,{fill:'#F4FBFE',stroke:K,w:SW});
  box(c,-74,-96,42,14,6,{fill:'#B9D3DF',stroke:K,w:4});
  circ(c,-53,-126,7,{fill:'#B9D3DF',stroke:K,w:4});
  c.beginPath();c.moveTo(-204,60);c.lineTo(-70,60);ink(c,{stroke:'#B9D3DF',w:5});
}

export function cross(c,{u=1}={}){
  const p=clamp(u,0,1);if(p<=0)return;
  c.save();c.lineCap='round';
  const segs=[[-190,-190,190,190],[-190,190,190,-190]];
  const draw=(col,w,off)=>{c.strokeStyle=col;c.lineWidth=w;for(const e of segs){c.beginPath();c.moveTo(e[0]+off,e[1]-off);c.lineTo(lerp(e[0],e[2],p)+off,lerp(e[1],e[3],p)-off);c.stroke()}};
  draw(K,86,0);draw('#E53935',64,0);draw('#FF8A80',12,14);
  c.restore();
}

export function person(c,{breath=0,lungs=0,t=0}={}){
  const br=clamp(breath,0,1),hl=clamp(lungs,0,1),skin='#F3C7A4';
  // arms
  limb(c,[[-220,-140],[-298,40],[-316,160]],skin,42);
  limb(c,[[220,-140],[298,40],[316,160]],skin,42);
  for(const s of [-1,1])circ(c,s*318,176,26,{fill:skin,stroke:K,w:SW});
  // neck
  box(c,0,-235,104,110,16,{fill:skin,stroke:K,w:SW});
  // torso
  c.beginPath();
  c.moveTo(-200,-180);c.bezierCurveTo(-240,-160,-252,-100,-236,-30);
  c.bezierCurveTo(-220,60,-195,160,-190,300);c.bezierCurveTo(-188,390,-212,450,-196,500);
  c.bezierCurveTo(-180,548,-120,556,-90,552);c.lineTo(90,552);
  c.bezierCurveTo(120,556,180,548,196,500);c.bezierCurveTo(212,450,188,390,190,300);
  c.bezierCurveTo(195,160,220,60,236,-30);c.bezierCurveTo(252,-100,240,-160,200,-180);
  c.bezierCurveTo(110,-202,-110,-202,-200,-180);c.closePath();
  ink(c,{fill:skin,stroke:K,w:SW});
  // belly button & waist hint
  c.beginPath();c.moveTo(-12,478);c.quadraticCurveTo(0,492,12,478);ink(c,{stroke:'#B9805A',w:5});
  // lungs
  const s=.72+.42*br,lf=mix('#F29B9B','#FF4D4D',hl);
  for(const sg of [-1,1]){
    c.save();c.translate(0,20);c.scale(sg*s,s);
    c.beginPath();c.moveTo(-40,-100);c.bezierCurveTo(-92,-118,-148,-80,-150,-8);
    c.bezierCurveTo(-152,66,-126,130,-86,146);c.bezierCurveTo(-60,154,-42,138,-38,104);
    c.bezierCurveTo(-30,60,-30,10,-34,-32);c.bezierCurveTo(-38,-68,-28,-90,-40,-100);c.closePath();
    ink(c,{fill:lf,stroke:K,w:SW});
    c.strokeStyle=mix('#C25B5B','#B71C1C',hl);c.lineWidth=6;c.lineCap='round';
    c.beginPath();c.moveTo(-56,-20);c.bezierCurveTo(-90,-10,-122,10,-130,40);c.moveTo(-62,-18);c.bezierCurveTo(-80,10,-88,50,-82,86);c.stroke();
    oval(c,-96,-42,22,42,{fill:'rgba(255,255,255,.28)'},.2);
    c.restore();
  }
  // windpipe + bronchi
  c.save();c.lineCap='round';c.lineJoin='round';
  const tp=()=>{c.beginPath();c.moveTo(0,-252);c.lineTo(0,-58);c.moveTo(0,-58);c.quadraticCurveTo(-26,-40,-72,-12);c.moveTo(0,-58);c.quadraticCurveTo(26,-40,72,-12)};
  tp();c.strokeStyle=K;c.lineWidth=40;c.stroke();tp();c.strokeStyle='#EBC9B2';c.lineWidth=28;c.stroke();
  c.strokeStyle='#C99A80';c.lineWidth=4;
  for(let y=-220;y<-70;y+=24){c.beginPath();c.moveTo(-10,y);c.lineTo(10,y);c.stroke()}
  c.restore();
  // head
  oval(c,0,-390,122,156,{fill:skin,stroke:K,w:SW});
  for(const sg of [-1,1]){circ(c,sg*122,-390,24,{fill:skin,stroke:K,w:SW});circ(c,sg*122,-390,10,{fill:'#D9A57F'})}
  c.beginPath();c.arc(0,-430,100,Math.PI*1.08,Math.PI*1.92);ink(c,{stroke:K,w:8}); // hair arc
  for(const sg of [-1,1]){
    circ(c,sg*44,-438,20,{fill:'#FFF',stroke:K,w:SW});
    circ(c,sg*44+4*Math.sin(t*2),-436,9,{fill:K});
    c.beginPath();c.moveTo(sg*44-26,-468);c.lineTo(sg*44+26,-470);ink(c,{stroke:K,w:7});
  }
  c.beginPath();c.moveTo(0,-405);c.quadraticCurveTo(12,-388,-4,-384);ink(c,{stroke:K,w:5}); // nose
  // mouth exactly at (0,-330)
  const mh=11+15*clamp(br,0,1);
  oval(c,0,-330,34,mh,{fill:'#6B2E2E',stroke:K,w:5});
  oval(c,0,-330+mh*.4,20,mh*.45,{fill:'#E57373'});
}

export function vessel(c,{t=0}={}){
  box(c,0,0,1080,292,46,{fill:'#E8A1A1',stroke:K,w:SW});
  box(c,0,0,1044,200,32,{fill:'#FFDCDC',stroke:'#C96B6B',w:4});
  c.save();c.strokeStyle='#F4B7B7';c.lineWidth=8;c.lineCap='round';
  c.beginPath();c.moveTo(-480,-132);c.lineTo(480,-132);c.moveTo(-480,132);c.lineTo(480,132);c.stroke();c.restore();
  const rows=[{y:-50,s:1,n:6},{y:46,s:.95,n:6},{y:106,s:.72,n:5}];
  rows.forEach((row,ri)=>{
    for(let i=0;i<row.n;i++){
      const seed=ri*31+i*7+3, off=rnd(seed)*190;
      let x=((i*190+off+t*150*(ri%2?1:.86))%1080+1080)%1080-540;
      const rx=46*row.s,ry=31*row.s,rot=(rnd(seed+9)-.5)*.7+Math.sin(t*3+i)*.12;
      c.save();c.translate(x,row.y+Math.sin(t*4+i*1.7)*4);c.rotate(rot);
      oval(c,0,0,rx,ry,{fill:'#E53935',stroke:K,w:4});
      oval(c,0,0,rx*.52,ry*.44,{fill:'#B71C1C'});
      oval(c,-rx*.42,-ry*.4,rx*.24,ry*.16,{fill:'#FF8A80'},-.4);
      c.restore();
    }
  });
}

export function water(c){
  c.beginPath();c.moveTo(0,-80);
  c.bezierCurveTo(20,-38,62,0,62,36);c.bezierCurveTo(62,68,34,82,0,82);
  c.bezierCurveTo(-34,82,-62,68,-62,36);c.bezierCurveTo(-62,0,-20,-38,0,-80);c.closePath();
  ink(c,{fill:'#4FC3F7',stroke:K,w:SW});
  oval(c,-22,18,11,24,{fill:'#B3E5FC'},.35);
  circ(c,20,44,6,{fill:'#B3E5FC'});
}

export function co2(c){
  const ball=(x,r,fill,lab)=>{circ(c,x,0,r,{fill,stroke:K,w:SW});oval(c,x-r*.3,-r*.36,r*.28,r*.15,{fill:'rgba(255,255,255,.45)'},-.5);text(c,lab,x,3,{size:r*1.05,weight:700,font:FONT,color:'#FFF'})};
  ball(-85,46,'#E53935','O');ball(85,46,'#E53935','O');ball(0,50,'#5F5F5F','C');
}

export function banner(c,str){
  c.save();c.fillStyle='#FFF';c.fillRect(-30,-30,1140,230);
  c.beginPath();c.moveTo(-30,200);c.lineTo(1110,200);ink(c,{stroke:K,w:9});
  text(c,str,540,120,{size:92,weight:700,font:FONT,color:'#000'});
  c.restore();
}

export function dude(c,{face='smug',t=0}={}){
  const pal='#F6D7C3';
  // legs + feet
  limb(c,[[-40,-180],[-58,-14]],'#3D4E70',18);
  limb(c,[[40,-180],[58,-14]],'#3D4E70',18);
  oval(c,-66,-6,34,14,{fill:'#2C3545',stroke:K,w:SW});
  oval(c,66,-6,34,14,{fill:'#2C3545',stroke:K,w:SW});
  // neck
  box(c,0,-420,46,44,12,{fill:pal,stroke:K,w:4});
  // shirt torso
  c.beginPath();c.moveTo(-78,-410);c.lineTo(78,-410);
  c.quadraticCurveTo(92,-400,88,-370);c.lineTo(72,-176);
  c.quadraticCurveTo(0,-160,-72,-176);c.lineTo(-88,-370);
  c.quadraticCurveTo(-92,-400,-78,-410);c.closePath();
  ink(c,{fill:'#FFFFFF',stroke:K,w:SW});
  c.beginPath();c.moveTo(-18,-410);c.lineTo(0,-382);c.lineTo(18,-410);ink(c,{stroke:K,w:5});
  circ(c,0,-300,5,{fill:K});circ(c,0,-250,5,{fill:K});
  // arms
  limb(c,[[-82,-388],[-136,-300],[-150,-236]],pal,14);
  limb(c,[[82,-388],[136,-300],[150,-236]],pal,14);
  circ(c,-152,-224,17,{fill:pal,stroke:K,w:4});
  circ(c,152,-224,17,{fill:pal,stroke:K,w:4});
  // ears
  const hx=0,hy=-580,hr=170;
  for(const s of [-1,1])circ(c,s*166,hy+8,26,{fill:pal,stroke:K,w:SW});
  // head with grey radial edge shading
  c.beginPath();c.arc(hx,hy,hr,0,TAU);c.fillStyle=pal;c.fill();
  const g=c.createRadialGradient(hx,hy,72,hx,hy,hr);
  g.addColorStop(0,'rgba(110,105,100,0)');g.addColorStop(.62,'rgba(110,105,100,0)');g.addColorStop(1,'rgba(100,96,92,.55)');
  c.fillStyle=g;c.fill();
  c.strokeStyle=K;c.lineWidth=6;c.stroke();
  // 3 hairs
  c.save();c.strokeStyle=K;c.lineWidth=10;c.lineCap='round';
  const sw=Math.sin(t*3)*5;
  c.beginPath();c.moveTo(-32,hy-hr+8);c.quadraticCurveTo(-44,hy-hr-22,-14+sw,hy-hr-30);c.stroke();
  c.beginPath();c.moveTo(0,hy-hr+2);c.quadraticCurveTo(12,hy-hr-28,-6+sw,hy-hr-40);c.stroke();
  c.beginPath();c.moveTo(30,hy-hr+8);c.quadraticCurveTo(48,hy-hr-18,26+sw,hy-hr-28);c.stroke();
  c.restore();
  // common nose
  c.beginPath();c.moveTo(-10,hy+12);c.quadraticCurveTo(16,hy+34,-6,hy+40);ink(c,{stroke:K,w:6});
  const ey=hy-22,ex=62;
  if(face==='smug'){
    for(const s of [-1,1]){
      c.beginPath();c.arc(s*ex,ey,31,0,Math.PI);c.closePath();ink(c,{fill:'#FFF',stroke:K,w:6});
      c.beginPath();c.moveTo(s*ex-31,ey);c.lineTo(s*ex+31,ey);ink(c,{stroke:K,w:8});
      circ(c,s*ex+11,ey+11,9,{fill:K});
      c.beginPath();c.moveTo(s*ex-34,ey-16);c.lineTo(s*ex+30,ey-24+(s>0?4:0));ink(c,{stroke:K,w:7});
    }
    c.beginPath();c.moveTo(-46,hy+58);c.quadraticCurveTo(8,hy+84,56,hy+42);ink(c,{stroke:K,w:8});
    c.beginPath();c.moveTo(56,hy+42);c.quadraticCurveTo(72,hy+34,72,hy+46);ink(c,{stroke:K,w:7});
  } else if(face==='shock'){
    for(const s of [-1,1]){
      circ(c,s*ex,ey+2,40,{fill:'#FFF',stroke:K,w:6});
      circ(c,s*ex+Math.sin(t*2)*3,ey+2,12,{fill:K});
      c.beginPath();c.moveTo(s*ex-32,ey-56);c.quadraticCurveTo(s*ex,ey-80,s*ex+34,ey-58);ink(c,{stroke:K,w:9});
    }
    oval(c,0,hy+66,44,40+6*Math.sin(t*9),{fill:'#6B2E2E',stroke:K,w:6});
    oval(c,0,hy+86,24,15,{fill:'#E57373'});
  } else if(face==='confused'){
    for(const s of [-1,1]){circ(c,s*ex,ey,25,{fill:'#FFF',stroke:K,w:6});circ(c,s*ex+(s<0?7:0),ey-2,9,{fill:K})}
    c.beginPath();c.moveTo(-ex-32,ey-66);c.quadraticCurveTo(-ex,ey-78,-ex+28,ey-58);ink(c,{stroke:K,w:10});
    c.beginPath();c.moveTo(ex-32,ey-38);c.quadraticCurveTo(ex,ey-32,ex+34,ey-44);ink(c,{stroke:K,w:10});
    c.beginPath();c.moveTo(-48,hy+58);c.bezierCurveTo(-26,hy+40,-6,hy+74,14,hy+56);c.bezierCurveTo(28,hy+44,42,hy+66,52,hy+50);ink(c,{stroke:K,w:8});
  } else if(face==='sad'){
    for(const s of [-1,1]){circ(c,s*ex,ey+4,26,{fill:'#FFF',stroke:K,w:6});circ(c,s*ex,ey+10,10,{fill:K})}
    c.beginPath();c.moveTo(-ex-30,ey-44);c.lineTo(-ex+28,ey-64);ink(c,{stroke:K,w:9});
    c.beginPath();c.moveTo(ex+30,ey-44);c.lineTo(ex-28,ey-64);ink(c,{stroke:K,w:9});
    c.beginPath();c.moveTo(-44,hy+60);c.quadraticCurveTo(0,hy+30,44,hy+60);ink(c,{stroke:K,w:8});
  } else {
    for(const s of [-1,1]){c.beginPath();c.arc(s*ex,ey+10,27,Math.PI*1.08,Math.PI*1.92);ink(c,{stroke:K,w:10})}
    c.beginPath();c.moveTo(-60,hy+40);c.quadraticCurveTo(0,hy+112,60,hy+40);c.closePath();ink(c,{fill:'#FFF',stroke:K,w:8});
    c.beginPath();c.moveTo(-42,hy+62);c.quadraticCurveTo(0,hy+88,42,hy+62);ink(c,{stroke:'#C96B6B',w:6});
  }
}
