// Drawing kit for the "where body fat goes" vertical cartoon lecture.
import {clamp,lerp,ss,TAU,rnd,circ,oval,box,poly,svg,text,ink,ARM,ARM_LINES} from './lib2.js';
const INK='#111111', LW=8, FLOOR='#9C9C9C', CRIMSON='#C8102E', EMERALD='#1E9E5A';
const SKIN='#F0C29F', SHIRT='#CBD4DA';
const hex=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
function mix(a,b,u){u=clamp(u,0,1);const A=hex(a),B=hex(b);return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],u)).toString(16).padStart(2,'0')).join('')}
function strokePath(c,pts,o,closed=false){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));if(closed)c.closePath();ink(c,o)}
function limb(c,pts,fill,w=22){c.save();c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=INK;c.lineWidth=w+16;c.stroke();c.strokeStyle=fill;c.lineWidth=w;c.stroke();c.restore()}

// ---------- page ----------
export function bg(c,t,id){
  const k=((Math.floor(id||0)%4)+4)%4;
  c.fillStyle=['#B4B4B4','#B1B2B4','#B5B1AE','#B2B5B1'][k];c.fillRect(0,0,1080,1920);
  c.fillStyle=FLOOR;c.fillRect(0,1330,1080,590);
}
// ---------- chapter bar ----------
export function bar(c,str){
  c.fillStyle=CRIMSON;c.fillRect(-540,-65,1080,130);
  poly(c,[[-540,-61],[540,-61]],{stroke:INK,w:LW},false);poly(c,[[-540,61],[540,61]],{stroke:INK,w:LW},false);
  const s=String(str||'').toUpperCase();
  c.save();c.font='700 76px Georgia, serif';const w=c.measureText(s).width;c.restore();
  text(c,s,0,4,{font:'Georgia, serif',weight:700,size:w>980?Math.max(28,76*980/w):76,color:'#FFFFFF'});
}
// ---------- fat lump (210x130) ----------
export function fat(c,o={}){
  const t=o.t||0;
  c.save();c.rotate(Math.sin(t*2)*0.025);
  c.beginPath();c.moveTo(-102,8);
  c.bezierCurveTo(-112,-42,-72,-68,-30,-56);c.bezierCurveTo(-14,-78,28,-78,42,-58);
  c.bezierCurveTo(78,-72,108,-46,101,2);c.bezierCurveTo(116,46,80,68,40,58);
  c.bezierCurveTo(20,74,-20,72,-38,58);c.bezierCurveTo(-76,70,-106,46,-102,8);c.closePath();
  ink(c,{fill:'#EBC23C',stroke:INK,w:LW});
  c.beginPath();c.moveTo(-62,-38);c.bezierCurveTo(-42,-50,-14,-52,2,-44);ink(c,{stroke:'#F7DC82',w:10});c.beginPath();c.moveTo(30,-46);c.quadraticCurveTo(52,-44,66,-28);ink(c,{stroke:'#F7DC82',w:10});
  c.beginPath();c.moveTo(38,38);c.quadraticCurveTo(64,34,78,14);ink(c,{stroke:'#C99A1E',w:8});
  c.restore();
}
// ---------- fat cell (skin r125 fixed, oil drop 100*cbrt(fill)) ----------
export function cell(c,o={}){
  const f=clamp(o.fill===undefined?1:o.fill,0,1);
  circ(c,0,0,125,{fill:'#F5D6BE',stroke:INK,w:LW});
  circ(c,0,0,113,{stroke:'#E3AC8C',w:6});
  const r=100*Math.cbrt(f);
  if(r>1.5){
    circ(c,4,2,r,{fill:'#F0B93B',stroke:INK,w:LW});
    if(r>26){
      c.beginPath();c.arc(4,2,r*0.68,Math.PI*1.05,Math.PI*1.55);ink(c,{stroke:'#FBDE8A',w:Math.max(6,r*0.09)});
      c.beginPath();c.arc(4,2,r*0.72,Math.PI*0.15,Math.PI*0.5);ink(c,{stroke:'#D49B1F',w:Math.max(5,r*0.07)});
    }
  }
  oval(c,94,-26,22,17,{fill:'#B4657A',stroke:INK,w:LW},-0.35);
  circ(c,91,-29,5,{fill:'#D48A9C'});
}
// ---------- muscle (flexed arm, burn 0..1 = heat) ----------
export function muscle(c,o={}){
  const burn=clamp(o.burn||0,0,1), t=o.t||0;
  c.save();
  if(burn>0){c.save();c.globalAlpha=0.22*burn;circ(c,0,0,250,{fill:'#FF5A2E'});c.restore()}
  svg(c,ARM,{fill:mix('#EE9C7C','#E8563A',burn),stroke:INK,w:LW});
  ARM_LINES.forEach(d=>svg(c,d,{stroke:INK,w:LW}));
  for(let i=0;i<4;i++){
    const x=-90+i*72, top=-94-(36+30*burn)*Math.abs(Math.sin(t*2+i));
    c.beginPath();c.moveTo(x,top);c.bezierCurveTo(x-20,top+22,x+20,top+42,x,top+74);
    ink(c,{stroke:burn>0.5?'#C8102E':'#E8563A',w:8});
  }
  c.restore();
}
// ---------- toilet side view (420x520) ----------
export function toilet(c){
  c.save();
  box(c,152,-104,114,214,18,{fill:'#F7F6F1',stroke:INK,w:LW});box(c,152,-224,132,28,10,{fill:'#FFFFFF',stroke:INK,w:LW});
  box(c,99,-164,20,16,6,{fill:'#D8D6CF',stroke:INK,w:LW});
  poly(c,[[-58,96],[-88,188],[-108,206],[108,206],[88,188],[58,96]],{fill:'#F7F6F1',stroke:INK,w:LW});
  box(c,0,216,236,30,12,{fill:'#FFFFFF',stroke:INK,w:LW});
  c.beginPath();c.moveTo(-190,-48);
  c.bezierCurveTo(-190,38,-122,112,-22,112);c.bezierCurveTo(58,112,108,74,116,14);
  c.lineTo(116,-48);c.closePath();ink(c,{fill:'#F7F6F1',stroke:INK,w:LW});
  oval(c,-34,-52,156,26,{fill:'#FFFFFF',stroke:INK,w:LW});oval(c,-34,-58,126,16,{fill:'#EDEBE4',stroke:INK,w:6});
  box(c,106,-54,26,22,6,{fill:'#D8D6CF',stroke:INK,w:LW});
  c.restore();
}
// ---------- big X (460x460), u = draw progress ----------
export function cross(c,o={}){
  const u=clamp(o.u===undefined?1:o.u,0,1);
  if(u<=0)return;
  const segs=[[-160,-160,160,160],[-160,160,160,-160]];
  c.save();c.lineCap='round';
  for(const pass of [{col:INK,w:92},{col:CRIMSON,w:74}]) for(const s of segs){
    c.beginPath();c.moveTo(s[0],s[1]);c.lineTo(lerp(s[0],s[2],u),lerp(s[1],s[3],u));
    c.strokeStyle=pass.col;c.lineWidth=pass.w;c.stroke();
  }
  c.restore();
}
// ---------- person (front, head to waist, 700x1100) ----------
function lungPath(c){
  c.beginPath();c.moveTo(-30,-95);
  c.bezierCurveTo(-78,-102,-122,-64,-127,-6);c.bezierCurveTo(-131,46,-96,92,-56,97);
  c.bezierCurveTo(-30,100,-16,76,-21,45);c.bezierCurveTo(-27,10,-19,-20,-17,-45);
  c.bezierCurveTo(-15,-70,-19,-90,-30,-95);c.closePath();
}
export function person(c,o={}){
  const breath=clamp(o.breath===undefined?0.5:o.breath,0,1), lungs=clamp(o.lungs||0,0,1);
  c.save();
  for(const s of [-1,1]){ // arms behind torso
    limb(c,[[s*196,-196],[s*296,56],[s*290,286]],SKIN,52);
    circ(c,s*288,326,36,{fill:SKIN,stroke:INK,w:LW});oval(c,s*256,316,14,24,{fill:SKIN,stroke:INK,w:LW},s*0.5);
  }
  box(c,0,-248,66,64,14,{fill:SKIN,stroke:INK,w:LW});
  c.beginPath();c.moveTo(-196,-196); // torso
  c.bezierCurveTo(-150,-238,150,-238,196,-196);c.bezierCurveTo(180,-40,172,220,168,560);
  c.lineTo(-168,560);c.bezierCurveTo(-172,220,-180,-40,-196,-196);c.closePath();
  ink(c,{fill:SHIRT,stroke:INK,w:LW});
  c.beginPath();c.moveTo(-70,-214);c.quadraticCurveTo(0,-160,70,-214);ink(c,{stroke:INK,w:LW});
  for(const s of [-1,1]){c.beginPath();c.moveTo(s*120,-214);c.quadraticCurveTo(s*138,-170,s*160,-140);ink(c,{stroke:'#A9B5BE',w:8});}
  oval(c,0,36,182,204,{fill:'#E7D8CC',stroke:'#9FACB4',w:8}); // chest window
  box(c,0,-128,30,150,12,{fill:'#EAD2BE',stroke:INK,w:LW}); // windpipe
  const bs=0.78+0.34*breath, grow=1+0.05*lungs, lf=mix('#EFA0AD','#1E9E5A',lungs);
  for(const s of [-1,1]){
    c.save();c.translate(0,20);c.scale(s*bs*grow,bs*grow);
    lungPath(c);ink(c,{fill:lf,stroke:INK,w:LW/bs});
    if(lungs>0.02){lungPath(c);ink(c,{stroke:'#8CF0B8',w:12/bs});}
    c.restore();
  }
  for(const s of [-1,1]){ // bronchi fork
    c.beginPath();c.moveTo(0,-58);c.quadraticCurveTo(s*24,-44,s*58,-6);ink(c,{stroke:INK,w:16});c.beginPath();c.moveTo(0,-58);c.quadraticCurveTo(s*24,-44,s*58,-6);ink(c,{stroke:'#EAD2BE',w:8});
  }
  box(c,0,-128,22,146,8,{fill:'#EAD2BE'});
  oval(c,0,-390,108,137,{fill:SKIN,stroke:INK,w:LW}); // head, forehead (0,-470)
  for(const s of [-1,1]) oval(c,s*108,-386,16,26,{fill:SKIN,stroke:INK,w:LW});
  c.beginPath();c.moveTo(-107,-396); // hair cap
  c.bezierCurveTo(-104,-480,-60,-524,0,-524);c.bezierCurveTo(60,-524,104,-480,107,-396);
  c.bezierCurveTo(78,-452,42,-472,0,-472);c.bezierCurveTo(-42,-472,-78,-452,-107,-396);c.closePath();
  ink(c,{fill:'#33373A',stroke:INK,w:LW});
  for(const s of [-1,1]){
    circ(c,s*42,-398,10,{fill:INK});
    c.beginPath();c.moveTo(s*42-24,-424);c.quadraticCurveTo(s*42,-436,s*42+24,-422);ink(c,{stroke:INK,w:9});
  }
  c.beginPath();c.moveTo(0,-392);c.quadraticCurveTo(8,-368,0,-360);ink(c,{stroke:'#B98262',w:8});c.beginPath();c.moveTo(-28,-330);c.quadraticCurveTo(0,-322,28,-330);ink(c,{stroke:INK,w:9}); // mouth at (0,-330)
  c.restore();
}
// ---------- blood vessel band (1080x300) ----------
export function vessel(c,o={}){
  const t=o.t||0;
  c.save();c.beginPath();c.rect(-540,-150,1080,300);c.clip();
  c.fillStyle='#F0C6BF';c.fillRect(-540,-150,1080,300);c.save();c.globalAlpha=0.35;
  for(let i=0;i<4;i++){
    const x=((i*360+t*40)%1440)-720;
    c.beginPath();c.moveTo(x,-60+i*40);c.lineTo(x+180,-60+i*40);ink(c,{stroke:'#E3A9A1',w:10});
  }
  c.restore();
  const ys=[-74,-24,44,82,-44,66,-84,12,52,-10];
  for(let i=0;i<10;i++){
    const x=((i*138+t*95)%1240)-620, y=ys[i]+Math.sin(t*2.2+i*1.7)*8, wob=Math.sin(t*1.6+i)*0.35;
    oval(c,x,y,36,26,{fill:'#D8362F',stroke:INK,w:6},wob);
    oval(c,x,y,19,12,{fill:'#B02620'},wob);
    c.beginPath();c.arc(x-8,y-12,10,Math.PI*1.05,Math.PI*1.55);ink(c,{stroke:'#F58C84',w:5});
  }
  c.fillStyle='#B85C60';c.fillRect(-540,-150,1080,30);c.fillRect(-540,120,1080,30);
  for(const y of [-150,-120,120,150]) poly(c,[[-540,y],[540,y]],{stroke:INK,w:LW},false);
  c.restore();
}
// ---------- water drop (130x160) ----------
export function water(c){
  c.beginPath();c.moveTo(0,-80);
  c.bezierCurveTo(26,-40,65,-6,65,34);c.bezierCurveTo(65,66,38,80,0,80);
  c.bezierCurveTo(-38,80,-65,66,-65,34);c.bezierCurveTo(-65,-6,-26,-40,0,-80);c.closePath();
  ink(c,{fill:'#5AA7E8',stroke:INK,w:LW});
  oval(c,-26,26,13,26,{fill:'#BEE0FF'},0.35);oval(c,26,42,8,14,{fill:'#3C85C9'},-0.4);
}
// ---------- CO2 (250x100) ----------
export function co2(c){
  const r=42;
  circ(c,-83,0,r,{fill:'#C8102E',stroke:INK,w:LW});circ(c,83,0,r,{fill:'#C8102E',stroke:INK,w:LW});
  circ(c,0,0,r,{fill:'#3A3A3A',stroke:INK,w:LW});
  for(const x of [-83,83]){
    c.beginPath();c.arc(x,0,r*0.68,Math.PI*1.08,Math.PI*1.48);ink(c,{stroke:'#F07A84',w:8});
    oval(c,x+12,17,12,8,{fill:'#9E0C24'},-0.4);
  }
  c.beginPath();c.arc(0,0,r*0.66,Math.PI*1.08,Math.PI*1.48);ink(c,{stroke:'#7A7A7A',w:8});
}
// ---------- host lecturer (420x700, origin at feet) ----------
export function host(c,o={}){
  const pose=o.pose||'idle', mouth=o.mouth||0, open=mouth>0.5;
  const JUM='#1E8087', JUM_D='#176A70', ey=-560;
  c.save();
  for(const s of [-1,1]){ // legs + shoes
    box(c,s*52,-118,58,190,18,{fill:'#2E3B46',stroke:INK,w:LW});
    oval(c,s*60,-14,50,22,{fill:'#1F1F1F',stroke:INK,w:LW});
  }
  let armL=[[-102,-404],[-150,-318],[-136,-232]], armR=[[102,-404],[150,-318],[136,-232]];
  if(pose==='point') armR=[[102,-402],[178,-366],[232,-344]];
  if(pose==='shrug'){armL=[[-102,-404],[-168,-452],[-178,-518]];armR=[[102,-404],[168,-452],[178,-518]];}
  if(pose==='sigh'){armL=[[-100,-398],[-148,-312],[-132,-228]];armR=[[100,-398],[148,-312],[132,-228]];}
  limb(c,armL,JUM,22);limb(c,armR,JUM,22);
  c.beginPath();c.moveTo(-106,-428); // jumper
  c.bezierCurveTo(-58,-446,58,-446,106,-428);c.bezierCurveTo(142,-392,148,-296,134,-196);
  c.bezierCurveTo(90,-180,-90,-180,-134,-196);c.bezierCurveTo(-148,-296,-142,-392,-106,-428);c.closePath();
  ink(c,{fill:JUM,stroke:INK,w:LW});
  c.beginPath();c.moveTo(-44,-432);c.quadraticCurveTo(0,-398,44,-432);ink(c,{stroke:JUM_D,w:9});
  c.beginPath();c.moveTo(-130,-210);c.quadraticCurveTo(0,-194,130,-210);ink(c,{stroke:JUM_D,w:8});
  strokePath(c,[[-48,-300],[48,-300],[34,-246],[-34,-246]],{stroke:JUM_D,w:7},true);
  box(c,0,-440,46,36,10,{fill:SKIN,stroke:INK,w:LW});
  if(pose==='point'){ // pointer stick under right hand
    c.save();c.lineCap='round';c.beginPath();c.moveTo(196,-296);c.lineTo(414,-462);
    c.strokeStyle=INK;c.lineWidth=22;c.stroke();c.strokeStyle='#8B5A2B';c.lineWidth=10;c.stroke();c.restore();
  }
  for(const arm of [armL,armR]){ // hands
    const h=arm[arm.length-1];
    if(pose==='shrug'){
      circ(c,h[0],h[1]-10,25,{fill:SKIN,stroke:INK,w:LW});
      for(let k=-1;k<=1;k++){c.beginPath();c.moveTo(h[0]+k*11,h[1]-32);c.lineTo(h[0]+k*13,h[1]-46);ink(c,{stroke:INK,w:8});}
    } else circ(c,h[0],h[1]+4,23,{fill:SKIN,stroke:INK,w:LW});
  }
  circ(c,0,-560,120,{fill:'#FFFFFF',stroke:INK,w:LW}); // head r120
  for(const s of [-1,1]) oval(c,s*120,-556,16,26,{fill:'#FFFFFF',stroke:INK,w:LW});
  c.beginPath();c.moveTo(-52,-660); // hair tuft
  c.bezierCurveTo(-46,-692,-14,-700,-2,-678);c.bezierCurveTo(4,-706,42,-708,46,-680);
  c.bezierCurveTo(66,-694,90,-680,82,-654);c.bezierCurveTo(40,-668,-10,-668,-52,-660);c.closePath();
  ink(c,{fill:'#2B2B2B',stroke:INK,w:LW});
  for(const s of [-1,1]) box(c,s*54,ey,88,58,10,{fill:'#EAF2F4',stroke:INK,w:LW}); // glasses
  poly(c,[[-10,ey],[10,ey]],{stroke:INK,w:LW},false);poly(c,[[-98,ey],[-118,ey-4]],{stroke:INK,w:LW},false);poly(c,[[98,ey],[118,ey-4]],{stroke:INK,w:LW},false);
  if(pose==='sigh'){
    for(const s of [-1,1]){c.beginPath();c.moveTo(s*54-24,ey-2);c.quadraticCurveTo(s*54,ey+14,s*54+24,ey-2);ink(c,{stroke:INK,w:8});}
  } else for(const s of [-1,1]) circ(c,s*54,ey,10,{fill:INK});
  const by=pose==='shrug'?-620:(pose==='sigh'?-600:-602);
  for(const s of [-1,1]){
    c.beginPath();
    if(pose==='shrug'){c.moveTo(s*22,by+4);c.lineTo(s*82,by-8);}else if(pose==='sigh'){c.moveTo(s*22,by+6);c.lineTo(s*78,by+12);}else {c.moveTo(s*24,by+2);c.lineTo(s*80,by-4);}
    ink(c,{stroke:INK,w:11});
  }
  const my=-494;
  if(open){
    oval(c,0,my+4,32,24,{fill:'#4A2020',stroke:INK,w:LW});
    oval(c,0,my+16,18,9,{fill:'#C4555A'});
  } else {
    c.beginPath();c.moveTo(-32,my);
    if(pose==='sigh')c.quadraticCurveTo(0,my-10,32,my);else c.quadraticCurveTo(0,my+10,32,my);
    ink(c,{stroke:INK,w:LW});
  }
  c.restore();
}
// ---------- pull-down projection screen (860x700, origin top centre) ----------
export function screen(c,o={}){
  const u=clamp(o.u===undefined?1:o.u,0,1), w=860;
  c.save();
  if(u>0.002){
    const h=640*u;
    box(c,0,40+h/2,w,h,0,{fill:'#FBFBF7',stroke:INK,w:LW});
    c.save();c.globalAlpha=0.6;
    poly(c,[[-w/2+12,52],[-w/2+12,40+h-4]],{stroke:'#E6E4DC',w:8},false);poly(c,[[w/2-12,52],[w/2-12,40+h-4]],{stroke:'#E6E4DC',w:8},false);
    c.restore();
    box(c,0,40+h+8,w+10,28,10,{fill:'#1A1A1A',stroke:INK,w:LW});
  }
  box(c,0,20,900,42,12,{fill:'#1A1A1A',stroke:INK,w:LW}); // roller bar
  c.save();c.globalAlpha=0.45;poly(c,[[-420,14],[420,14]],{stroke:'#555555',w:6},false);c.restore();
  c.restore();
}
