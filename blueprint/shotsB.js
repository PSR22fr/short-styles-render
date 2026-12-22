// Beats 6-11: blueprint shots for "where body fat goes" (the video loops: beat 11 ends on beat 1's first frame)
import {at,ink,circ,box,text,arrow,cam,clamp,lerp,ss,pop} from './lib2.js';
import {bg,fat,cell,water,co2,person,badge,counter} from './kit.js';

const LINE='#EAF0FF', AMBER='#EDA355', MINT='#5EEAD4', WATER='#7DB7FF';
const FAINT='rgba(255,255,255,.05)', MONO='Consolas';

function hatchBox(c,x,y,w,h,r,gap=16,alpha=.26){
  c.save();
  c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,r); c.clip();
  c.strokeStyle=LINE; c.globalAlpha*=alpha; c.lineWidth=2.5; c.lineCap='butt';
  const x0=x-w/2,x1=x+w/2,y0=y-h/2,y1=y+h/2;
  for(let d=x0-h;d<x1;d+=gap){c.beginPath(); c.moveTo(d,y1); c.lineTo(d+h,y0); c.stroke()}
  c.restore();
}
function fatPath(cc){
  cc.moveTo(-100,15); cc.bezierCurveTo(-112,-38,-64,-72,-22,-58); cc.bezierCurveTo(-6,-78,38,-80,58,-52);
  cc.bezierCurveTo(98,-60,116,-14,100,18); cc.bezierCurveTo(94,52,52,68,10,58);
  cc.bezierCurveTo(-18,74,-54,64,-70,48); cc.bezierCurveTo(-90,44,-102,34,-100,15); cc.closePath();
}
function ghostFat(c,x,y,s){
  c.save(); c.translate(x,y); c.scale(s,s);
  c.setLineDash([16,13]); c.strokeStyle='rgba(237,163,85,.5)'; c.lineWidth=4; c.lineJoin='round';
  c.beginPath(); fatPath(c); c.stroke(); c.restore();
}
function appear(t,when){return t<when?0:.84+.16*pop(t,when,.3)}
function dashedBox(c,x,y,w,h,r){
  c.save(); c.setLineDash([18,14]);
  box(c,x,y,w,h,r,{stroke:LINE,w:4,fill:FAINT});
  c.restore();
}
function waterPath(c,x0,y0,x1,y1,w,t){
  const u=ss(w,w+.35,t);
  if(u<=0) return;
  c.save(); c.strokeStyle=WATER; c.lineWidth=4; c.lineCap='round'; c.setLineDash([14,12]);
  c.globalAlpha*=.7; c.beginPath(); c.moveTo(x0,y0); c.lineTo(lerp(x0,x1,u),lerp(y0,y1,u)); c.stroke(); c.restore();
  circ(c,x0,y0,7,{fill:WATER});
  if(t>w+.35){
    for(let k=0;k<3;k++){
      const q=((t-(w+.35))*.7+k/3)%1;
      const a=clamp(Math.min(1,q*8,(1-q)*6),0,1);
      c.save(); c.globalAlpha*=a;
      at(c,lerp(x0,x1,q),lerp(y0,y1,q),.26,0,()=>water(c));
      c.restore();
    }
  }
}

export const shots={
  6:(c,t,beat,p,W)=>{
    const wWater=W('water'), wCarbon=W('carbon');
    bg(c,t,beat.id);
    const zoom=1+.03*ss(beat.start,beat.end,t);
    cam(c,540,960,zoom,()=>{
      at(c,540,330,appear(t,beat.start),0,()=>badge(c,'FAT + OXYGEN',AMBER));
      arrow(c,540,420,540,560,{u:ss(beat.start,beat.start+.4,t),color:LINE,w:6,head:34});
      dashedBox(c,290,830,400,420,26);
      dashedBox(c,790,830,400,420,26);
      if(t>=wWater){
        const s=pop(t,wWater,.34);
        at(c,290,812,1.6*s,0,()=>water(c));
        at(c,290,1008,s,0,()=>text(c,'WATER',0,0,{size:40,font:MONO,color:WATER,weight:700}));
      }
      if(t>=wCarbon){
        const s=pop(t,wCarbon,.34);
        at(c,790,862,1.4*s,0,()=>co2(c));
        at(c,790,1008,s,0,()=>text(c,'CO2',0,0,{size:40,font:MONO,color:LINE,weight:700}));
      }
    });
  },

  7:(c,t,beat,p,W)=>{
    const wSweat=W('sweat'), wPee=W('pee'), wBreath=W('breath');
    bg(c,t,beat.id);
    const zoom=1+.04*ss(beat.start,beat.end,t);
    cam(c,540,960,zoom,()=>{
      at(c,540,800,.85,0,()=>person(c,{breath:.55+.25*(1+Math.sin(t*1.6))/2,t}));
      waterPath(c,480,401,289,450,wSweat,t);
      waterPath(c,540,518,748,455,wBreath,t);
      waterPath(c,540,1072,275,1250,wPee,t);
      const list=[[wSweat,'SWEAT',170,450],[wBreath,'BREATH',880,455],[wPee,'PEE',185,1255]];
      for(const [w,s,bx,by] of list){
        if(t>=w) at(c,bx,by,appear(t,w),0,()=>badge(c,s,WATER));
      }
    });
  },

  8:(c,t,beat,p,W)=>{
    const wOnly=W('only'), wLungs=W('lungs');
    bg(c,t,beat.id);
    const zoom=1+.05*ss(beat.start,beat.end,t);
    cam(c,540,960,zoom,()=>{
      at(c,540,870,.95,0,()=>person(c,{breath:.6+.3*Math.sin(t*1.5),lungs:1,t}));
      if(t>=wOnly){
        for(let k=0;k<6;k++){
          const age=t-wOnly-k*.14;
          if(age<=0) continue;
          const u=(age%1.15)/1.15, side=k%2?1:-1;
          let x,y;
          if(u<.4){ const q=u/.4; x=lerp(540+side*88,540,q); y=lerp(887,690,q); }
          else if(u<.68){ const q=(u-.4)/.28; x=540; y=lerp(690,518,q); }
          else { const q=(u-.68)/.32; x=540+side*75*q; y=lerp(518,232,q); }
          const a=clamp(Math.min(1,u*7,(1-u)*5),0,1);
          c.save(); c.globalAlpha*=a;
          at(c,x,y+40,.5,.14*side*u,()=>co2(c));
          c.restore();
        }
      }
      if(t>=wLungs) at(c,540,250,appear(t,wLungs),0,()=>badge(c,'EXIT: LUNGS',MINT));
    });
  },

  9:(c,t,beat,p,W)=>{
    const wBreathe=W('breathe'), wMore=W('more');
    bg(c,t,beat.id);
    const zoom=1+.03*ss(beat.start,beat.end,t);
    const f=ss(wBreathe,wBreathe+.55,t);
    const Y=i=>519+i*86.9;
    cam(c,540,960,zoom,()=>{
      for(let i=0;i<10;i++) box(c,540,Y(i),520,78,14,{stroke:AMBER,w:5,fill:'rgba(237,163,85,.14)'});
      if(f>0){
        c.save(); c.globalAlpha*=f;
        for(let i=0;i<8;i++) box(c,540,Y(i),520,78,14,{stroke:MINT,w:5,fill:'rgba(94,234,212,.26)'});
        const y9=Y(8), top=y9-39, cut=top+78*.4;
        c.save(); c.beginPath(); c.roundRect(280,top,520,78,14); c.clip();
        c.fillStyle='rgba(94,234,212,.26)'; c.fillRect(280,top,520,78*.4);
        c.fillStyle='rgba(125,183,255,.24)'; c.fillRect(280,cut,520,78*.6);
        c.strokeStyle=MINT; c.lineWidth=5; c.beginPath(); c.roundRect(280,top,520,78,14); c.stroke();
        c.save(); c.beginPath(); c.rect(280,cut,520,78*.6+8); c.clip();
        c.strokeStyle=WATER; c.beginPath(); c.roundRect(280,top,520,78,14); c.stroke(); c.restore();
        c.beginPath(); c.moveTo(284,cut); c.lineTo(796,cut); c.strokeStyle=MINT; c.lineWidth=3; c.stroke();
        c.restore();
        box(c,540,Y(9),520,78,14,{stroke:WATER,w:5,fill:'rgba(125,183,255,.24)'});
        c.restore();
      }
      if(t>=wMore) at(c,540,330,pop(t,wMore,.34),0,()=>counter(c,'8.4 KG','OUT OF 10',MINT));
    });
  },

  10:(c,t,beat,p,W)=>{
    const wVanish=W('vanish'), wShrink=W('shrink'), wWait=W('wait');
    bg(c,t,beat.id);
    const zoom=1+.04*ss(beat.start,beat.end,t);
    const fill=lerp(1,.15,ss(wVanish,wShrink+.6,t));
    cam(c,540,960,zoom,()=>{
      const pos=[[-1.5,760],[-.5,760],[.5,760],[1.5,760],[-1,930],[0,930],[1,930]];
      pos.forEach(([k,y],i)=>{
        at(c,540+k*178,y+3*Math.sin(t*1.4+i),.62,0,()=>cell(c,{fill,t}));
      });
      at(c,540,330,1,0,()=>badge(c,'CELLS: 7',t>=wWait?MINT:LINE));
    });
  },

  11:(c,t,beat,p,W)=>{
    bg(c,t,1);
    const dur=beat.end-beat.start, tl=t-beat.end;
    const zoom=1+.03*(1-ss(beat.start,beat.end,t));
    cam(c,540,960,zoom,()=>{
      box(c,540,1275,560,150,36,{stroke:LINE,w:5,fill:FAINT});
      hatchBox(c,540,1275,560,150,36,18,.26);
      box(c,540,1275,560,150,36,{stroke:LINE,w:5});
      box(c,540,1180,700,58,16,{stroke:LINE,w:5,fill:'rgba(255,255,255,.07)'});
      hatchBox(c,540,1180,700,58,16,16,.2);
      box(c,540,1180,700,58,16,{stroke:LINE,w:5});
      circ(c,540,1275,74,{stroke:LINE,w:5,fill:'rgba(8,11,30,.6)'});
      for(let i=0;i<=8;i++){
        const a=Math.PI*(1.1+.8*i/8), ca=Math.cos(a), sa=Math.sin(a);
        c.beginPath(); c.moveTo(540+ca*56,1275+sa*56); c.lineTo(540+ca*68,1275+sa*68);
        c.strokeStyle=LINE; c.lineWidth=4; c.lineCap='round'; c.stroke();
      }
      const an=-Math.PI/2+.45*Math.sin(tl*2.4);
      c.beginPath(); c.moveTo(540,1275); c.lineTo(540+Math.cos(an)*50,1275+Math.sin(an)*50);
      ink(c,{stroke:AMBER,w:5});
      circ(c,540,1275,9,{fill:LINE});

      for(let i=0;i<10;i++){
        const row=4-Math.floor(i/2), side=i%2;
        const x=540+(side?92:-92), y=1086-row*98;
        const tv=beat.start+(.08+(9-i)*.058)*dur;
        if(t<tv) ghostFat(c,x,y,.9);
        else at(c,x,y,.9*pop(t,tv,.3),0,()=>fat(c,{t:tl}));
      }

      at(c,540,404,1,0,()=>counter(c,'10.0 KG',null,AMBER));
    });
  }
};
