import {at,ink,circ,oval,box,poly,text,cam} from './lib2.js';
import {clamp,lerp,ss,pop} from './base.js';
import {bg,fat,water,co2,person,host,screen,cell} from './kit.js';

const INK='#111111', GREEN='#1E9E5A';
const mouthOf=t=>Math.sin(t*22)>0?1:0;
const zoomAt=(b,t,z=0.026)=>1+z*ss(b.start,b.end,t);
const hostAt=(c,t,x,pose)=>at(c,x,1390,.8,0,()=>host(c,{pose,mouth:mouthOf(t)}));

const stream=(t,w,off=0,dur=1.15,gap=0.27,n=5,loop=1.5)=>{
  const out=[];
  for(let i=0;i<n;i++){
    const d=t-w-i*gap-off;
    if(d<0)continue;
    const u=(d%loop)/dur;
    if(u>=0&&u<1)out.push([i,u]);
  }
  return out;
};

const pedestal=(c,x,label,on)=>{
  box(c,x,1145,190,490,8,{fill:'#FFFFFF',stroke:INK,w:8});
  box(c,x,900,220,36,10,{fill:'#FFFFFF',stroke:INK,w:8});
  box(c,x,1210,164,58,10,{fill:on?'#F2F2EE':'#FBFBF7',stroke:INK,w:8});
  text(c,label,x,1212,{size:34,weight:800,color:INK});
  if(!on) text(c,'?',x,812,{size:116,weight:800,color:'#3A3A3A'});
};

export const shots={

  6:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const wWater=W('water'), wCo2=W('carbon');
    cam(c,540,960,zoomAt(beat,t),()=>{
      pedestal(c,560,'WATER',t>=wWater);
      pedestal(c,860,'CO2',t>=wCo2);
      if(t>=wWater){
        const u=ss(wWater,wWater+.34,t), sc=1.5*pop(t,wWater,.32);
        at(c,560,lerp(430,780,u)+Math.sin(t*2.2)*4,sc,0,()=>water(c));
      }
      if(t>=wCo2){
        const u=ss(wCo2,wCo2+.34,t), sc=1.1*pop(t,wCo2,.32);
        at(c,860,lerp(470,842,u)+Math.sin(t*2.4+1)*4,sc,0,()=>co2(c));
      }
      hostAt(c,t,230,'point');
    });
  },

  7:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const wS=W('sweat'), wP=W('pee'), wB=W('breath');
    cam(c,540,960,zoomAt(beat,t),()=>{
      at(c,640,800,.95,0,()=>person(c,{t,breath:.5+.3*Math.sin(t*2.2),lungs:.15}));
      const drop=(x,y,sc)=>at(c,x,y,sc,0,()=>water(c));
      for(const [i,u] of stream(t,wS,0,1.1,.27,5)) drop(668-150*u,363-64*Math.sin(Math.PI*u)+26*u,.38*(1-ss(.8,1,u)));
      for(const [i,u] of stream(t,wP,0,1.1,.27,5)) drop(640+54*u,1208+128*u,.38*(1-ss(.8,1,u)));
      for(const [i,u] of stream(t,wB,0,1.1,.27,5)) drop(666+170*u,487-30*Math.sin(Math.PI*u)+18*u,.38*(1-ss(.8,1,u)));
      at(c,200,470,1,0,()=>{
        box(c,0,0,300,330,18,{fill:'#FBFBF7',stroke:INK,w:8});
        box(c,0,-165,120,44,14,{fill:'#1A1A1A',stroke:INK,w:8});
        const rows=[['SWEAT',-92,wS],['PEE',0,wP],['BREATH',92,wB]];
        for(const [s,y,w] of rows){
          text(c,s,-28,y,{size:42,weight:800,color:INK});
          if(t>=w){
            at(c,104,y+1,pop(t,w,.24),0,()=>poly(c,[[-18,0],[-6,13],[20,-16]],{stroke:GREEN,w:16},false));
          }
        }
      });
      hostAt(c,t,230,'idle');
    });
  },

  8:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const wOnly=W('only'), wExit=W('exit');
    cam(c,540,960,zoomAt(beat,t),()=>{
      at(c,540,850,1.1,0,()=>person(c,{t,breath:.5+.35*Math.sin(t*2.4),lungs:1}));
      if(t>=wOnly){
        for(const [i,u] of stream(t,wOnly,0,1.05,.2,5,1.4)){
          const v=clamp(u/.55,0,1), q=clamp((u-.55)/.45,0,1);
          const x=lerp(540+(i%2?1:-1)*95*(1-ss(0,.7,v)),860,q), y=lerp(lerp(872,487,v),330,q);
          const sc=.4*ss(0,.12,u)*(1-ss(.75,1,u));
          if(sc>.01) at(c,x,y,sc,0,()=>co2(c));
        }
      }
      if(t>=wExit){
        const s=pop(t,wExit,.32);
        at(c,880,270,s,0,()=>{
          box(c,0,0,310,130,20,{fill:GREEN,stroke:INK,w:8});
          text(c,'EXIT',0,4,{size:86,weight:800,color:'#FFFFFF'});
        });
      }
    });
  },

  9:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const wBreathe=W('breathe'), wMore=W('more');
    cam(c,540,960,zoomAt(beat,t),()=>{
      at(c,560,190,1,0,()=>{c.save();c.scale(1,900/640);screen(c,{u:1});c.restore();});
      const base=1000, px=60;
      const h1=8.4*px*ss(wBreathe,wBreathe+.65,t);
      const h2=1.6*px*ss(wMore,wMore+.55,t);
      c.save();
      poly(c,[[395,base],[920,base]],{stroke:INK,w:8},false);
      if(h1>0.5) box(c,520,base-h1/2,150,h1,4,{fill:'#3A3A3A',stroke:INK,w:8});
      if(h2>0.5) box(c,790,base-h2/2,150,h2,4,{fill:'#5AA7E8',stroke:INK,w:8});
      text(c,'8.4 KG',520,base-h1-38,{size:46,weight:800,color:INK});
      text(c,'1.6 KG',790,base-h2-38,{size:46,weight:800,color:INK});
      text(c,'BREATHED OUT',520,1050,{size:30,weight:800,color:INK});
      text(c,'WATER',790,1050,{size:30,weight:800,color:INK});
      c.restore();
      hostAt(c,t,215,'idle');
    });
  },

  10:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const wShrink=W('shrink'), wWait=W('wait');
    const f=lerp(1,.15,ss(wShrink-.2,wShrink-.2+.7,t));
    const POS=[[-130,-235],[130,-235],[-265,0],[0,0],[265,0],[-130,235],[130,235]];
    cam(c,540,960,zoomAt(beat,t),()=>{
      POS.forEach(([dx,dy],i)=>{
        at(c,640+dx,760+dy,1,0,()=>{
          cell(c,{fill:f});
          const bl=(Math.sin(t*2.3+i*.9)+1)/2>.95;
          if(bl){
            poly(c,[[-34,-6],[-18,-6]],{stroke:INK,w:8},false);
            poly(c,[[18,-6],[34,-6]],{stroke:INK,w:8},false);
          } else {
            circ(c,-26,-6,7,{fill:INK});
            circ(c,26,-6,7,{fill:INK});
          }
          poly(c,[[-18,28],[18,24]],{stroke:INK,w:8},false);
        });
      });
      if(t>=wWait){
        at(c,880,300,pop(t,wWait,.35),0,()=>{
          circ(c,0,0,74,{fill:'#FFFFFF',stroke:INK,w:8});
          for(let k=0;k<12;k++){
            const a=k*Math.PI/6;
            poly(c,[[Math.cos(a)*56,Math.sin(a)*56],[Math.cos(a)*64,Math.sin(a)*64]],{stroke:INK,w:8},false);
          }
          const ma=t*2.2, ha=t*2.2/12;
          poly(c,[[0,0],[Math.cos(ha)*36,Math.sin(ha)*36]],{stroke:INK,w:10},false);
          poly(c,[[0,0],[Math.cos(ma)*54,Math.sin(ma)*54]],{stroke:INK,w:8},false);
          circ(c,0,0,8,{fill:INK});
        });
      }
      hostAt(c,t,230,'sigh');
    });
  },

  11:(c,t,beat,p,W)=>{
    bg(c,t,1);
    const tF=t*(1-p);
    cam(c,540,1037,1.22+0.03*Math.sin(Math.PI*p)**2,()=>{
      hostAt(c,t*(1-p),270,'idle');
      const dur=beat.end-beat.start;
      const step=dur*0.8/10;
      const cols=[655,825];
      for(let i=0;i<10;i++){
        const r=4-Math.floor(i/2), col=i%2;
        const x=cols[col], y=1274-r*94;
        const tV=beat.start+(9-i+0.5)*step;
        const sc=0.75*ss(tV-.14,tV,t);
        if(sc>0.02) at(c,x,y,sc,0,()=>fat(c,{t:tF}));
      }
      at(c,740,792,1,-0.06,()=>text(c,'10 KG',0,0,{
        font:'Georgia, serif',weight:700,size:118,color:'#FFFFFF',stroke:INK,sw:16
      }));
    });
  }

};
