// Blueprint drawing kit for "where body fat goes" (1080x1920 vertical short)
import {clamp,lerp,rnd,TAU,ink,circ,oval,box,text,svg,ARM,ARM_LINES} from './lib2.js';

const LINE='#EAF0FF', AMBER='#EDA355', CORAL='#E5555B', MINT='#5EEAD4', WATER='#7DB7FF';
const FAINT='rgba(255,255,255,.05)', DARK='#0D1533', MONO='Consolas';

function hatch(c,x0,y0,x1,y1,color,gap=14,w=2.5,alpha=.45){
  const H=y1-y0;
  c.save(); c.beginPath(); c.rect(x0,y0,x1-x0,H); c.clip();
  c.strokeStyle=color; c.globalAlpha*=alpha; c.lineWidth=w; c.lineCap='butt';
  for(let d=x0-H;d<x1;d+=gap){c.beginPath();c.moveTo(d,y1);c.lineTo(d+H,y0);c.stroke()}
  c.restore();
}
function hatched(c,pathFn,x0,y0,x1,y1,color,o={}){
  c.save(); c.beginPath(); pathFn(c); c.clip();
  hatch(c,x0,y0,x1,y1,color,o.gap,o.w,o.alpha);
  c.restore();
}

export function bg(c,t=0,id=0){
  const k=+id||0, cx=540+Math.sin(k*1.7)*70, cy=960+Math.cos(k*1.3)*60;
  const g=c.createRadialGradient(cx,cy,60,cx,cy,1200);
  g.addColorStop(0,'#17244B'); g.addColorStop(1,'#080B1E');
  c.save(); c.fillStyle=g; c.fillRect(0,0,1080,1920);
  c.fillStyle=`hsla(${(215+(k*37)%60)%360},45%,35%,.10)`; c.fillRect(0,0,1080,1920);
  c.lineCap='butt';
  for(let x=0;x<=1080;x+=60){const m=x%300===0; c.strokeStyle=`rgba(255,255,255,${m?.14:.06})`; c.lineWidth=m?2.5:1.5; c.beginPath(); c.moveTo(x+.5,0); c.lineTo(x+.5,1920); c.stroke()}
  for(let y=0;y<=1920;y+=60){const m=y%300===0; c.strokeStyle=`rgba(255,255,255,${m?.14:.06})`; c.lineWidth=m?2.5:1.5; c.beginPath(); c.moveTo(0,y+.5); c.lineTo(1080,y+.5); c.stroke()}
  c.restore();
}

export function fat(c,{t=0}={}){
  c.save(); c.rotate(.03*Math.sin(t*1.2)); c.scale(1,1+.025*Math.sin(t*2));
  const p=cc=>{
    cc.moveTo(-100,15); cc.bezierCurveTo(-112,-38,-64,-72,-22,-58); cc.bezierCurveTo(-6,-78,38,-80,58,-52);
    cc.bezierCurveTo(98,-60,116,-14,100,18); cc.bezierCurveTo(94,52,52,68,10,58);
    cc.bezierCurveTo(-18,74,-54,64,-70,48); cc.bezierCurveTo(-90,44,-102,34,-100,15); cc.closePath();
  };
  c.beginPath(); p(c); ink(c,{stroke:AMBER,w:5,fill:'rgba(237,163,85,.12)'});
  hatched(c,p,-120,-90,120,80,AMBER,{gap:15,w:2.5,alpha:.45});
  c.beginPath(); p(c); ink(c,{stroke:AMBER,w:5});
  c.save(); c.globalAlpha=.55;
  c.beginPath(); c.arc(-42,-12,18,-.6,1.5); ink(c,{stroke:AMBER,w:4});
  c.beginPath(); c.arc(38,10,14,.4,2.4); ink(c,{stroke:AMBER,w:4});
  c.restore(); c.restore();
}

export function cell(c,{fill=.4,t=0}={}){
  circ(c,0,0,125,{stroke:LINE,w:5,fill:FAINT});
  const r=100*Math.cbrt(clamp(fill,0,1));
  if(r>1){
    const p=cc=>{cc.arc(0,0,r,0,TAU)};
    c.beginPath(); p(c); ink(c,{stroke:AMBER,w:5,fill:'rgba(237,163,85,.16)'});
    hatched(c,p,-r,-r,r,r,AMBER,{gap:14,w:2.5,alpha:.35});
    c.beginPath(); p(c); ink(c,{stroke:AMBER,w:5});
    c.beginPath(); c.arc(0,0,r*.72,Math.PI*1.05,Math.PI*1.35); ink(c,{stroke:'rgba(237,163,85,.75)',w:5});
  }
  const a=-.8+.06*Math.sin(t*1.4), nx=Math.cos(a)*95, ny=Math.sin(a)*95;
  circ(c,nx,ny,21,{stroke:LINE,w:4,fill:'rgba(234,240,255,.12)'});
  circ(c,nx,ny,7,{fill:LINE});
}

export function muscle(c,{burn=0,t=0}={}){
  svg(c,ARM,{fill:FAINT,stroke:LINE,w:5});
  c.save(); c.globalAlpha=burn*.3; c.fillStyle=AMBER; c.fill(new Path2D(ARM)); c.restore();
  c.save(); c.clip(new Path2D(ARM)); hatch(c,-320,-240,280,200,LINE,20,2.5,.3); c.restore();
  for(const d of ARM_LINES) svg(c,d,{stroke:LINE,w:4});
  c.save(); c.globalAlpha=burn;
  for(let i=0;i<4;i++){ const x=-190+i*70; c.beginPath(); for(let k=0;k<=8;k++) c.lineTo(x+11*Math.sin(t*5+k*.8+i*1.4),-165-k*9); ink(c,{stroke:AMBER,w:5}); }
  c.restore();
}

export function toilet(c){
  const bowl=cc=>{
    cc.moveTo(95,-56); cc.lineTo(-172,-56); cc.bezierCurveTo(-196,-56,-200,-22,-188,10);
    cc.bezierCurveTo(-172,62,-120,98,-58,108); cc.lineTo(55,108);
    cc.bezierCurveTo(98,108,112,90,116,58); cc.lineTo(116,-56); cc.closePath();
  };
  c.beginPath(); bowl(c); ink(c,{stroke:LINE,w:5,fill:FAINT});
  hatched(c,bowl,-200,-60,120,110,LINE,{gap:18,w:2.5,alpha:.3});
  c.beginPath(); bowl(c); ink(c,{stroke:LINE,w:5});
  const ped=cc=>{cc.moveTo(-52,108); cc.lineTo(50,108); cc.lineTo(42,212); cc.lineTo(-42,212); cc.closePath()};
  c.beginPath(); ped(c); ink(c,{stroke:LINE,w:5,fill:FAINT});
  hatched(c,ped,-55,108,55,212,LINE,{gap:16,w:2.5,alpha:.3});
  c.beginPath(); ped(c); ink(c,{stroke:LINE,w:5});
  box(c,0,224,182,44,12,{stroke:LINE,w:5,fill:FAINT});
  box(c,-38,-70,300,28,14,{stroke:LINE,w:5,fill:'rgba(255,255,255,.08)'});
  const tank=cc=>{cc.roundRect(95,-240,110,190,14)};
  c.beginPath(); tank(c); ink(c,{stroke:LINE,w:5,fill:FAINT});
  hatched(c,tank,95,-240,205,-50,LINE,{gap:16,w:2.5,alpha:.3});
  c.beginPath(); tank(c); ink(c,{stroke:LINE,w:5});
  box(c,150,-249,126,16,6,{stroke:LINE,w:5,fill:FAINT});
  c.beginPath(); c.moveTo(150,-212); c.lineTo(172,-204); ink(c,{stroke:LINE,w:5});
  circ(c,178,-203,9,{stroke:LINE,w:4,fill:FAINT});
  c.beginPath(); c.moveTo(-165,-44); c.quadraticCurveTo(-40,-28,105,-44); ink(c,{stroke:LINE,w:4});
}

export function cross(c,{u=1}={}){
  u=clamp(u,0,1);
  const e=207;
  c.save(); c.lineCap='round'; c.strokeStyle=CORAL; c.lineWidth=46;
  const seg=(x1,y1,x2,y2,uu)=>{
    if(uu<=0)return;
    c.beginPath(); c.moveTo(x1,y1); c.lineTo(lerp(x1,x2,uu),lerp(y1,y2,uu)); c.stroke();
  };
  seg(-e,-e,e,e,u); seg(-e,e,e,-e,clamp(u*1.2-.2,0,1));
  c.restore();
}

export function person(c,{breath=.7,lungs=0,t=0}={}){
  const arm=side=>{
    c.save(); c.scale(side,1);
    c.beginPath(); c.moveTo(-230,-170);
    c.bezierCurveTo(-300,-150,-335,-80,-330,0); c.bezierCurveTo(-325,120,-340,260,-325,400);
    c.bezierCurveTo(-322,450,-262,462,-252,415); c.bezierCurveTo(-248,380,-258,350,-255,300);
    c.bezierCurveTo(-248,180,-252,80,-232,10); c.bezierCurveTo(-222,-20,-215,-30,-208,-48);
    ink(c,{stroke:LINE,w:5});
    c.beginPath(); c.moveTo(-300,430); c.quadraticCurveTo(-286,441,-274,432); ink(c,{stroke:LINE,w:4});
    c.beginPath(); c.moveTo(-290,448); c.quadraticCurveTo(-278,456,-268,446); ink(c,{stroke:LINE,w:4});
    c.restore();
  };
  arm(-1); arm(1);
  c.beginPath(); c.moveTo(-55,-235);
  c.bezierCurveTo(-100,-235,-160,-222,-225,-190); c.bezierCurveTo(-252,-175,-256,-140,-250,-100);
  c.bezierCurveTo(-235,-20,-226,40,-218,120); c.bezierCurveTo(-205,260,-192,420,-188,548);
  c.lineTo(188,548);
  c.bezierCurveTo(192,420,205,260,218,120); c.bezierCurveTo(226,40,235,-20,250,-100);
  c.bezierCurveTo(256,-140,252,-175,225,-190); c.bezierCurveTo(160,-222,100,-235,55,-235); c.closePath();
  ink(c,{stroke:LINE,w:5,fill:FAINT});
  c.beginPath(); c.moveTo(-48,-238); c.lineTo(-45,-285); c.moveTo(48,-238); c.lineTo(45,-285); ink(c,{stroke:LINE,w:5});
  c.beginPath(); c.moveTo(0,458); c.quadraticCurveTo(11,470,0,482); ink(c,{stroke:LINE,w:4});
  oval(c,0,-400,102,132,{stroke:LINE,w:5,fill:FAINT});
  oval(c,-106,-400,18,32,{stroke:LINE,w:5});
  oval(c,106,-400,18,32,{stroke:LINE,w:5});
  c.beginPath(); c.moveTo(-101,-440); c.bezierCurveTo(-98,-548,98,-548,101,-440);
  c.bezierCurveTo(62,-500,20,-494,0,-492); c.bezierCurveTo(-20,-494,-62,-500,-101,-440); c.closePath();
  ink(c,{stroke:LINE,w:5,fill:'rgba(234,240,255,.07)'});
  circ(c,-38,-424,8,{stroke:LINE,w:4,fill:LINE});
  circ(c,38,-424,8,{stroke:LINE,w:4,fill:LINE});
  c.beginPath(); c.moveTo(-58,-452); c.quadraticCurveTo(-38,-462,-18,-452);
  c.moveTo(18,-452); c.quadraticCurveTo(38,-462,58,-452); ink(c,{stroke:LINE,w:5});
  c.beginPath(); c.moveTo(0,-412); c.lineTo(8,-382); c.quadraticCurveTo(0,-375,-8,-380); ink(c,{stroke:LINE,w:5});
  oval(c,0,-330,28,13,{stroke:LINE,w:5,fill:'rgba(234,240,255,.08)'});
  const s=.78+.34*clamp(breath,0,1);
  const lung=side=>{
    c.save(); c.translate(0,20); c.scale(side*s,s); c.translate(0,-20);
    const p=cc=>{
      cc.moveTo(-42,-70); cc.bezierCurveTo(-65,-88,-105,-82,-128,-40); cc.bezierCurveTo(-158,10,-158,78,-122,115);
      cc.bezierCurveTo(-98,140,-58,135,-46,98); cc.bezierCurveTo(-36,50,-32,-10,-42,-70); cc.closePath();
    };
    c.beginPath(); p(c); ink(c,{stroke:LINE,w:5/s,fill:FAINT});
    if(lungs>0){
      const l=clamp(lungs,0,1);
      c.save(); c.globalAlpha*=l*.4; c.fillStyle=MINT; c.beginPath(); p(c); c.fill(); c.restore();
      c.save(); c.globalAlpha*=l; c.beginPath(); p(c); ink(c,{stroke:MINT,w:5/s}); c.restore();
    }
    c.beginPath();
    c.moveTo(-42,-60); c.quadraticCurveTo(-75,-40,-90,-10);
    c.moveTo(-62,-52); c.quadraticCurveTo(-85,-50,-105,-30);
    c.moveTo(-90,-10); c.quadraticCurveTo(-110,20,-112,55);
    ink(c,{stroke:LINE,w:3.5/s});
    c.restore();
  };
  lung(-1); lung(1);
  c.beginPath();
  c.moveTo(-14,-248); c.lineTo(-14,-62); c.quadraticCurveTo(-14,-40,-48,-18);
  c.moveTo(14,-248); c.lineTo(14,-62); c.quadraticCurveTo(14,-40,48,-18);
  c.moveTo(-14,-248); c.quadraticCurveTo(0,-262,14,-248);
  ink(c,{stroke:LINE,w:5});
  for(const y of [-222,-196,-170,-144,-118,-92]){c.beginPath(); c.moveTo(-14,y); c.lineTo(14,y); ink(c,{stroke:LINE,w:3})}
}

export function vessel(c,{t=0}={}){
  const band=cc=>{cc.moveTo(-540,-135); cc.lineTo(540,-135); cc.lineTo(540,135); cc.lineTo(-540,135); cc.closePath()};
  c.save(); c.beginPath(); band(c); ink(c,{fill:'rgba(125,183,255,.06)'}); c.restore();
  c.beginPath(); c.moveTo(-540,-135); c.lineTo(540,-135); c.moveTo(-540,135); c.lineTo(540,135); ink(c,{stroke:LINE,w:5});
  const lanes=[-72,-28,22,66,-48,48,-90,8];
  for(let i=0;i<8;i++){
    const x=((i*150+t*80)%1180+1180)%1180-590;
    const y=lanes[i]+10*Math.sin(x*.012+i*1.7);
    const r=32+10*rnd(i*3+2), sq=.62+.08*rnd(i*7+4);
    c.save(); c.translate(x,y); c.rotate(.12*Math.sin(i*2.1+x*.004)); c.scale(1.18,1);
    c.beginPath(); c.ellipse(0,0,r,r*sq,0,0,TAU); ink(c,{stroke:CORAL,w:4,fill:'rgba(229,85,91,.32)'});
    c.beginPath(); c.ellipse(0,0,r*.48,r*sq*.46,0,0,TAU); ink(c,{stroke:'rgba(229,85,91,.75)',w:3});
    c.restore();
  }
}

export function water(c){
  const p=cc=>{
    cc.moveTo(0,-80); cc.bezierCurveTo(18,-50,65,-5,65,25); cc.bezierCurveTo(65,62,36,80,0,80);
    cc.bezierCurveTo(-36,80,-65,62,-65,25); cc.bezierCurveTo(-65,-5,-18,-50,0,-80); cc.closePath();
  };
  c.beginPath(); p(c); ink(c,{stroke:WATER,w:5,fill:'rgba(125,183,255,.15)'});
  hatched(c,p,-70,-85,70,85,WATER,{gap:14,w:2.5,alpha:.4});
  c.beginPath(); p(c); ink(c,{stroke:WATER,w:5});
  c.beginPath(); c.arc(-8,20,34,Math.PI*.75,Math.PI*1.25); ink(c,{stroke:'rgba(125,183,255,.8)',w:5});
}

export function co2(c){
  for(const [x,s] of [[-84,'O'],[0,'C'],[84,'O']]){
    circ(c,x,0,42,{stroke:LINE,w:5,fill:FAINT});
    text(c,s,x,2,{size:42,font:MONO,color:LINE,weight:700});
  }
}

export function badge(c,str,color=AMBER){
  const s=String(str);
  c.save(); c.font=`700 50px ${MONO}`; const tw=c.measureText(s).width; c.restore();
  box(c,0,0,Math.max(tw+84,150),86,43,{fill:DARK,stroke:color,w:3});
  text(c,s,0,3,{size:50,font:MONO,color,weight:700});
}

export function counter(c,str,label,color=AMBER){
  text(c,String(str),0,-24,{size:120,font:MONO,color,weight:700});
  if(label) text(c,String(label),0,64,{size:38,font:MONO,color:'#A9B8DD',weight:700});
}
