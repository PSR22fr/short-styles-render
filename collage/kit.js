// Editorial paper-collage drawing kit. Pure functions of their arguments.
import {at,circ,oval,svg,text,ARM,ARM_LINES,clamp,ss,TAU} from './lib2.js';

const PAPER='#EFE8DA', EDGE='#FBF8F0', INK='#1d1d1b', RED='#C4452F', TEAL='#2E7F7C', SLATE='#28323C', YEL='#F5D800';
const st=t=>Math.floor(t*12)/12;
const bp=fn=>(c)=>{c.beginPath();fn(c);c.closePath()};
const rectPath=(x,y,w,h,r)=>bp(c=>c.roundRect(x-w/2,y-h/2,w,h,r));
const circPath=(x,y,r)=>bp(c=>c.arc(x,y,r,0,TAU));
const ovalPath=(x,y,rx,ry,rot=0)=>bp(c=>c.ellipse(x,y,rx,ry,rot,0,TAU));

function dotGrid(c,color,x0=-500,y0=7,x1=500,y1=560){
  c.fillStyle=color;c.beginPath();
  for(let y=y0;y<=y1;y+=14)for(let x=x0;x<=x1;x+=14){c.moveTo(x+3.2,y);c.arc(x,y,3.2,0,TAU)}
  c.fill();
}
function cut(c,build,fill,o={}){
  const edge=o.edge??14, dots=o.dots!==false;
  c.save();
  if(o.shadow!==false){c.shadowColor='rgba(0,0,0,.28)';c.shadowBlur=16;c.shadowOffsetX=7;c.shadowOffsetY=10}
  build(c);c.fillStyle=EDGE;c.fill();
  if(edge>0){c.strokeStyle=EDGE;c.lineWidth=edge*2;c.lineJoin='round';c.lineCap='round';c.stroke()}
  c.restore();
  c.save();build(c);c.fillStyle=fill;c.fill();
  if(dots){c.save();build(c);c.clip();c.beginPath();c.rect(-2000,0,4000,2400);c.clip();
    const b=o.dotBox||[-500,7,500,560];dotGrid(c,o.dotColor||'rgba(0,0,0,.13)',...b);c.restore()}
  c.restore();
}
function cutStroke(c,build,fill,w,o={}){
  const edge=o.edge??12;
  c.save();c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=12;c.shadowOffsetX=5;c.shadowOffsetY=7;
  build(c);c.strokeStyle=EDGE;c.lineWidth=w+edge*2;c.lineCap='round';c.lineJoin='round';c.stroke();c.restore();
  build(c);c.strokeStyle=fill;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke();
}
function cutSvg(c,d,fill,o={}){
  const edge=o.edge??14;
  c.save();c.shadowColor='rgba(0,0,0,.28)';c.shadowBlur=16;c.shadowOffsetX=7;c.shadowOffsetY=10;
  svg(c,d,{fill:EDGE,stroke:EDGE,w:edge*2});c.restore();
  svg(c,d,{fill});
}

export function bg(c,t,id=0){
  const k=Math.abs(Math.floor(Number(id)||0));
  c.save();c.fillStyle=PAPER;c.fillRect(-300,-300,1700,2600);
  const cols=[70,330,590,850,1110];
  c.save();c.strokeStyle='rgba(40,50,60,.06)';c.lineWidth=2;
  cols.forEach(x=>{c.beginPath();c.moveTo(x,40);c.lineTo(x,1880);c.stroke()});
  c.strokeStyle='rgba(40,50,60,.045)';c.lineWidth=2;
  for(let i=0;i<cols.length-1;i++){
    const x0=cols[i]+24,x1=cols[i+1]-24;
    for(let y=100;y<1850;y+=54){
      const len=(x1-x0)*(0.55+0.35*Math.sin((y+i*97)*0.017));
      c.beginPath();c.moveTo(x0,y);c.lineTo(x0+Math.max(30,len),y);c.stroke();
    }
  }
  c.restore();
  const col=[RED,TEAL,SLATE][k%3], typ=k%4;
  c.save();c.shadowColor='rgba(0,0,0,.14)';c.shadowBlur=26;c.shadowOffsetX=10;c.shadowOffsetY=14;
  c.fillStyle=col;c.globalAlpha=.95;c.beginPath();
  if(typ===0)c.arc(800,480,430,0,TAU);
  else if(typ===1){c.translate(300,1380);c.rotate(-.18);c.roundRect(-380,-280,760,560,50)}
  else if(typ===2)c.arc(240,430,380,0,TAU);
  else{c.translate(850,1220);c.rotate(.22);c.roundRect(-310,-350,620,700,40)}
  c.fill();c.restore();c.restore();
}

export function fat(c,{t=0}={}){
  const ts=st(t),s=1+0.02*Math.sin(ts*TAU),r=0.035*Math.sin(ts*TAU*0.7);
  c.save();c.rotate(r);c.scale(s,s);
  cut(c,c=>{c.beginPath();c.moveTo(-98,8);c.bezierCurveTo(-108,-22,-84,-52,-46,-48);c.bezierCurveTo(-22,-70,28,-72,52,-52);c.bezierCurveTo(84,-58,104,-34,96,-8);c.bezierCurveTo(110,18,96,48,60,50);c.bezierCurveTo(38,64,-10,64,-34,54);c.bezierCurveTo(-72,60,-102,40,-98,8);c.closePath()},'#E2B04B',{dotColor:'rgba(120,75,15,.16)'});
  c.save();c.strokeStyle='rgba(130,80,20,.45)';c.lineWidth=5;c.lineCap='round';
  c.beginPath();c.moveTo(-48,-14);c.quadraticCurveTo(-20,-38,10,-26);c.stroke();
  c.beginPath();c.moveTo(18,16);c.quadraticCurveTo(48,2,74,22);c.stroke();
  c.beginPath();c.moveTo(-66,30);c.quadraticCurveTo(-42,44,-16,32);c.stroke();c.restore();
  oval(c,-34,-30,30,14,{fill:'rgba(255,255,255,.32)'},-0.25);
  c.restore();
}

export function cell(c,{fill=1,t=0}={}){
  const f=clamp(fill,0,1),ts=st(t);
  cut(c,circPath(0,0,125),'#F2D8C8',{dotColor:'rgba(150,80,60,.12)'});
  circ(c,0,0,113,{stroke:'rgba(180,110,90,.35)',w:5});
  const r=100*Math.cbrt(f),wob=1+0.015*Math.sin(ts*TAU);
  if(r>2)cut(c,circPath(0,0,r*wob),'#E8B84B',{edge:10,dotColor:'rgba(120,75,15,.16)'});
  if(r>20)oval(c,-r*0.28,-r*0.3,r*0.28,r*0.16,{fill:'rgba(255,255,255,.35)'},-0.5);
  const a=-0.72+0.04*Math.sin(ts*TAU),nx=Math.cos(a)*101,ny=Math.sin(a)*101;
  cut(c,circPath(nx,ny,19),'#B5675A',{edge:8,dots:false});
  circ(c,nx-5,ny-5,5,{fill:'rgba(255,255,255,.25)'});
}

export function muscle(c,{burn=0,t=0}={}){
  const b=clamp(burn,0,1),ts=st(t),wob=0.012*Math.sin(ts*TAU);
  c.save();c.rotate(wob);
  cutSvg(c,ARM,'#E6A57D',{edge:14});
  const p=new Path2D(ARM);
  c.save();c.clip(p);c.beginPath();c.rect(-400,0,800,400);c.clip();
  dotGrid(c,'rgba(130,65,35,.15)',-400,7,400,300);c.restore();
  if(b>0){c.save();c.clip(p);c.globalAlpha=0.55*b;c.fillStyle='#E04A2E';c.fillRect(-350,-260,700,520);c.restore()}
  c.save();ARM_LINES.forEach(d=>svg(c,d,{stroke:'#B4694B',w:8}));c.restore();
  c.save();c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=10;c.lineCap='round';
  c.beginPath();c.moveTo(-210,-30);c.quadraticCurveTo(-80,-118,50,-110);c.stroke();c.restore();
  if(b>0.05){
    c.save();c.strokeStyle=`rgba(224,74,46,${0.25+0.55*b})`;c.lineWidth=7;c.lineCap='round';
    for(let i=0;i<3;i++){const x=-40+i*70,yy=-150-18*b;c.beginPath();c.moveTo(x,yy);c.bezierCurveTo(x+18,yy-20,x-18,yy-40,x,yy-60-20*b);c.stroke()}
    const sw=0.5+0.5*Math.sin(ts*TAU);c.fillStyle='rgba(120,190,215,.85)';
    for(let i=0;i<2;i++){const x=120+i*46,y=-70+i*22+12*sw;c.beginPath();c.ellipse(x,y,7,12,0.3,0,TAU);c.fill()}
    c.restore();
  }
  c.restore();
}

export function toilet(c){
  cut(c,c=>{c.beginPath();c.moveTo(-38,104);c.lineTo(138,104);c.bezierCurveTo(138,168,122,220,112,250);c.lineTo(-8,250);c.bezierCurveTo(-22,205,-32,158,-38,104);c.closePath()},'#EDE9DE',{dotColor:'rgba(60,70,80,.10)'});
  cut(c,rectPath(52,250,150,18,9),'#E3DED2',{edge:12,dots:false});
  cut(c,rectPath(-125,-160,140,176,18),'#F6F3EA',{dotColor:'rgba(60,70,80,.09)'});
  cut(c,rectPath(-125,-253,160,20,10),'#FBF9F2',{edge:12,dots:false});
  cut(c,circPath(-184,-205,13),SLATE,{edge:8,dots:false});
  c.save();c.strokeStyle=SLATE;c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(-184,-205);c.lineTo(-203,-193);c.stroke();c.restore();
  cut(c,c=>{c.beginPath();c.moveTo(-90,-58);c.lineTo(60,-58);c.bezierCurveTo(145,-58,205,-10,200,60);c.bezierCurveTo(196,118,150,142,75,142);c.lineTo(-20,142);c.bezierCurveTo(-78,142,-102,108,-96,62);c.closePath()},'#F6F3EA',{dotColor:'rgba(60,70,80,.09)'});
  cut(c,ovalPath(68,38,94,34),'#77B3B0',{edge:8,dots:false});
  cut(c,rectPath(55,-72,290,30,15),'#FFFFFF',{edge:10,dots:false});
  c.save();c.strokeStyle='rgba(40,50,60,.35)';c.lineWidth=5;c.lineCap='round';
  c.beginPath();c.moveTo(-76,-72);c.lineTo(186,-72);c.stroke();
  c.beginPath();c.moveTo(-60,64);c.bezierCurveTo(-55,105,-10,126,75,126);c.stroke();c.restore();
}

export function cross(c,{u=1}={}){
  const k=clamp(u,0,1);if(k<=0)return;
  const s=0.72+0.28*ss(0,1,k);
  c.save();c.globalAlpha=ss(0,0.25,k);c.scale(s,s);
  for(const a of [Math.PI/4,-Math.PI/4]){
    c.save();c.rotate(a);
    cut(c,rectPath(0,0,550,100,50),RED,{dotColor:'rgba(90,20,10,.16)',dotBox:[-400,7,400,400]});
    c.restore();
  }
  c.restore();
}

function lungBuild(c){
  c.beginPath();
  c.moveTo(-28,-92);c.bezierCurveTo(-58,-72,-112,-48,-132,-4);c.bezierCurveTo(-152,42,-136,104,-96,132);c.bezierCurveTo(-66,152,-30,130,-26,92);c.bezierCurveTo(-22,54,-24,18,-30,-18);c.bezierCurveTo(-34,-44,-36,-70,-28,-92);c.closePath();
  c.moveTo(28,-92);c.bezierCurveTo(58,-72,112,-48,132,-4);c.bezierCurveTo(152,42,136,104,96,132);c.bezierCurveTo(66,152,30,130,26,92);c.bezierCurveTo(22,54,24,18,30,-18);c.bezierCurveTo(34,-44,36,-70,28,-92);c.closePath();
}
export function person(c,{breath=0,lungs=0,t=0}={}){
  const br=clamp(breath,0,1),lg=clamp(lungs,0,1);
  // body with arms down to waist
  cut(c,c=>{c.beginPath();c.moveTo(-58,-262);c.bezierCurveTo(-125,-264,-205,-250,-260,-205);c.bezierCurveTo(-315,-160,-338,-60,-338,60);c.bezierCurveTo(-338,180,-328,300,-306,392);c.bezierCurveTo(-296,428,-262,442,-236,426);c.bezierCurveTo(-216,412,-214,380,-220,340);c.lineTo(-232,180);c.bezierCurveTo(-225,260,-220,420,-215,548);c.lineTo(215,548);c.bezierCurveTo(220,420,225,260,232,180);c.lineTo(220,340);c.bezierCurveTo(214,380,216,412,236,426);c.bezierCurveTo(262,442,296,428,306,392);c.bezierCurveTo(328,300,338,180,338,60);c.bezierCurveTo(338,-60,315,-160,260,-205);c.bezierCurveTo(205,-250,125,-264,58,-262);c.closePath()},'#E9AE84',{dotColor:'rgba(140,70,35,.12)'});
  oval(c,0,480,86,46,{fill:'rgba(255,255,255,.12)'});
  c.save();c.strokeStyle='rgba(140,70,35,.35)';c.lineWidth=5;c.lineCap='round';
  c.beginPath();c.moveTo(0,452);c.quadraticCurveTo(6,466,0,480);c.stroke();
  c.beginPath();c.moveTo(-40,-195);c.quadraticCurveTo(-105,-180,-150,-160);c.stroke();
  c.beginPath();c.moveTo(40,-195);c.quadraticCurveTo(105,-180,150,-160);c.stroke();c.restore();
  // neck and ears
  cut(c,rectPath(0,-270,92,100,34),'#DDA079',{edge:10,dots:false});
  cut(c,circPath(-108,-405,18),'#E9AE84',{edge:8,dots:false});
  cut(c,circPath(108,-405,18),'#E9AE84',{edge:8,dots:false});
  // head
  cut(c,ovalPath(0,-410,108,138),'#E9AE84',{dots:false});
  // hair
  cut(c,c=>{c.beginPath();c.moveTo(-110,-450);c.bezierCurveTo(-120,-525,-66,-558,0,-556);c.bezierCurveTo(68,-558,122,-525,110,-450);c.bezierCurveTo(100,-478,80,-500,48,-505);c.bezierCurveTo(22,-488,-20,-488,-48,-505);c.bezierCurveTo(-80,-500,-100,-478,-110,-450);c.closePath()},'#3A302B',{edge:10,dots:false});
  // face
  oval(c,0,-470,34,16,{fill:'rgba(255,255,255,.18)'});
  oval(c,-42,-420,9,11,{fill:INK});oval(c,42,-420,9,11,{fill:INK});
  c.save();c.strokeStyle='#4A332A';c.lineWidth=6;c.lineCap='round';
  c.beginPath();c.moveTo(-62,-444);c.quadraticCurveTo(-42,-454,-24,-444);c.stroke();
  c.beginPath();c.moveTo(24,-444);c.quadraticCurveTo(42,-454,62,-444);c.stroke();
  c.strokeStyle='#B56F50';c.lineWidth=5;
  c.beginPath();c.moveTo(0,-402);c.quadraticCurveTo(-12,-382,4,-378);c.stroke();c.restore();
  oval(c,-72,-378,24,14,{fill:'rgba(196,69,47,.16)'});
  oval(c,72,-378,24,14,{fill:'rgba(196,69,47,.16)'});
  oval(c,0,-330,22,10,{fill:'#A8483F'});
  oval(c,0,-333,17,5,{fill:'rgba(255,255,255,.18)'});
  // windpipe and bronchi
  cutStroke(c,c=>{c.beginPath();c.moveTo(0,-255);c.lineTo(0,-55);c.moveTo(0,-55);c.lineTo(-58,-5);c.moveTo(0,-55);c.lineTo(58,-5)},'#F0D3C4',22,{edge:10});
  // lungs centred at (0,20), size grows with breath
  const s=0.72+0.36*br;
  at(c,0,20,s,0,c=>{
    cut(c,lungBuild,'#E58E86',{edge:10,dotColor:'rgba(100,20,20,.14)'});
    if(lg>0){c.save();lungBuild(c);c.clip();c.fillStyle=`rgba(245,216,0,${0.62*lg})`;c.fillRect(-200,-140,400,300);c.restore()}
    c.save();c.strokeStyle='rgba(150,55,50,.55)';c.lineWidth=7;c.lineCap='round';
    c.beginPath();c.moveTo(-28,-60);c.lineTo(-70,-10);c.lineTo(-110,40);c.moveTo(-70,-10);c.lineTo(-55,60);
    c.moveTo(28,-60);c.lineTo(70,-10);c.lineTo(110,40);c.moveTo(70,-10);c.lineTo(55,60);c.stroke();c.restore();
  });
}

export function vessel(c,{t=0}={}){
  const ts=st(t);
  cut(c,rectPath(0,0,1080,300,150),'#E7A79C',{dotColor:'rgba(120,40,30,.12)',dotBox:[-540,7,540,160]});
  cut(c,rectPath(0,0,1000,210,105),'#F6D9CF',{edge:10,dots:false});
  c.save();c.beginPath();c.roundRect(-500,-105,1000,210,105);c.clip();
  for(let i=0;i<12;i++){
    const speed=38+(i*23)%44,base=i*149+(i*i*37)%600;
    const x=(((base+ts*speed)%1120)+1120)%1120-560;
    const y=-50+((i*53)%101),r=42+((i*29)%16);
    c.save();c.translate(x,y);c.rotate((((i*31)%50)-25)*Math.PI/180+0.15*Math.sin(ts*TAU+i));
    cut(c,circPath(0,0,r),RED,{edge:6,dots:false});
    oval(c,0,0,r*0.55,r*0.4,{fill:'#9E2F22'});
    oval(c,-r*0.3,-r*0.32,r*0.22,r*0.12,{fill:'rgba(255,255,255,.25)'},-0.4);
    c.restore();
  }
  c.restore();
}

export function water(c){
  cut(c,c=>{c.beginPath();c.moveTo(0,-80);c.bezierCurveTo(20,-45,65,-5,65,32);c.bezierCurveTo(65,62,36,80,0,80);c.bezierCurveTo(-36,80,-65,62,-65,32);c.bezierCurveTo(-65,-5,-20,-45,0,-80);c.closePath()},'#5FAAC6',{dotColor:'rgba(20,80,120,.18)'});
  c.save();c.strokeStyle='rgba(255,255,255,.42)';c.lineWidth=10;c.lineCap='round';
  c.beginPath();c.moveTo(-30,22);c.bezierCurveTo(-36,44,-20,62,0,66);c.stroke();c.restore();
}

export function co2(c){
  const balls=[[-75,0,RED,'O'],[75,0,RED,'O'],[0,0,SLATE,'C']];
  balls.forEach(([x,y,col,ch])=>{
    cut(c,circPath(x,y,36),col,{edge:14,dotColor:'rgba(0,0,0,.14)',dotBox:[-120,7,120,60]});
    text(c,ch,x,y+2,{font:'Arial',size:34,weight:700,color:EDGE});
  });
}

export function headline(c,str,{u=1,size=92}={}){
  const k=clamp(u,0,1),pad=26,h=size*0.55;
  c.save();c.font=`700 ${size}px Georgia`;const w=c.measureText(str).width;c.restore();
  if(k>0){
    c.save();c.translate(0,size*0.08);c.rotate(-0.018);
    c.fillStyle=YEL;c.globalAlpha=.95;
    c.beginPath();c.roundRect(-w/2-pad,-h/2,(w+2*pad)*k,h,8);c.fill();c.restore();
  }
  text(c,str,0,0,{font:'Georgia',size,weight:700,color:INK});
}

export function strip(c,str){
  let h=0;for(let i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))|0;
  const rot=((Math.abs(h)%13)-6)*0.006;
  c.save();c.rotate(rot);
  c.font='700 52px Georgia';const w=c.measureText(str).width;
  const W=w+110,H=88,N=12,pts=[];
  for(let i=0;i<=N;i++)pts.push([-W/2+W*i/N,-H/2+Math.sin(i*2.7+h*0.01)*4+Math.sin(i*5.1)*2]);
  for(let i=1;i<4;i++)pts.push([W/2+(i%2?4:-3),-H/2+H*i/4]);
  for(let i=N;i>=0;i--)pts.push([-W/2+W*i/N,H/2+Math.sin(i*3.3+h)*4]);
  for(let i=1;i<4;i++)pts.push([-W/2+(i%2?4:-3),H/2-H*i/4]);
  c.save();c.shadowColor='rgba(0,0,0,.28)';c.shadowBlur=14;c.shadowOffsetX=5;c.shadowOffsetY=9;
  c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();
  c.fillStyle='#FFFCF4';c.fill();c.restore();
  c.strokeStyle='rgba(180,170,150,.45)';c.lineWidth=2;
  c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.stroke();
  text(c,str,0,1,{font:'Georgia',size:52,weight:700,color:INK});
  c.restore();
}

export function source(c,str){
  text(c,str,0,0,{font:'Arial',size:30,weight:400,color:'#6b665c'});
}
