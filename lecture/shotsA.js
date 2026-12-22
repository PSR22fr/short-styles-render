import {at,ink,circ,oval,box,poly,text,cam} from './lib2.js';
import {clamp,lerp,ss,pop} from './base.js';
import {bg,bar,fat,cell,muscle,toilet,cross,host,vessel,screen} from './kit.js';

const INK='#111111';
const mouthOf=t=>Math.sin(t*22)>0?1:0;
const zoomAt=(b,t,z=0.026)=>1+z*ss(b.start,b.end,t);
const hostAt=(c,t,x,pose)=>at(c,x,1390,.8,0,()=>host(c,{pose,mouth:mouthOf(t)}));
const screenAt=(c,u)=>at(c,560,190,1,0,()=>screen(c,{u}));
const crossU=(t,w)=>ss(w,w+0.32,t);

const puff=(c,x,y,u)=>{
  if(u<=0||u>=1)return;
  c.save();c.globalAlpha=1-u;
  circ(c,x,y,20+72*u,{fill:'#F2F2F2',stroke:INK,w:8});
  c.restore();
};

const drop=(c,x,y,s)=>{
  c.save();c.translate(x,y);c.scale(s,s);
  c.beginPath();c.moveTo(0,-30);
  c.bezierCurveTo(14,-14,26,2,26,14);c.bezierCurveTo(26,30,14,34,0,34);
  c.bezierCurveTo(-14,34,-26,30,-26,14);c.bezierCurveTo(-26,2,-14,-14,0,-30);c.closePath();
  ink(c,{fill:'#F0B93B',stroke:INK,w:8});
  circ(c,-8,13,5,{fill:'#FBDE8A'});
  c.restore();
};

const RING=[];
for(let i=0;i<6;i++){const a=i*Math.PI/3;RING.push([560+230*Math.cos(a),530+230*Math.sin(a)]);}

const o2=(c,x,y,s)=>{
  at(c,x,y,s,0,()=>{
    circ(c,0,0,40,{fill:'#57A8E8',stroke:INK,w:8});
    text(c,'O2',0,3,{size:34,weight:800,color:'#FFFFFF'});
  });
};

export const shots={

  1:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const wHere=W('Where');
    const pose=t>=wHere?'shrug':'idle';
    cam(c,540,1037,1.22*zoomAt(beat,t),()=>{
      hostAt(c,t,270,pose);
      const step=clamp((beat.end-wHere-0.45)/10,0.07,0.2);
      const cols=[655,825];
      for(let i=0;i<10;i++){
        const r=4-Math.floor(i/2), col=i%2;
        const x=cols[col], y=1274-r*94;
        const tV=wHere+(i+0.5)*step;
        const sc=0.75*(1-ss(tV,tV+0.16,t));
        if(sc>0.02) at(c,x,y,sc,0,()=>fat(c,{t}));
        puff(c,x,y,(t-tV)/0.36);
      }
      at(c,740,792,1,-0.06,()=>text(c,'10 KG',0,0,{
        font:'Georgia, serif',weight:700,size:118,color:'#FFFFFF',stroke:INK,sw:16
      }));
    });
  },

  2:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const wM=W('muscle'), wA=W('And'), wP=W('poop');
    const cut=t<wA;
    const pose=cut?(t>=wM+0.32?'sigh':'idle'):(t>=wP+0.32?'sigh':'idle');
    cam(c,540,960,zoomAt(beat,t),()=>{
      if(cut){
        const bx=lerp(1640,540,ss(beat.start,beat.start+0.35,t));
        at(c,bx,260,1,0,()=>bar(c,'ANSWER 1 | MUSCLE'));
        at(c,640,760,1,0,()=>muscle(c,{t}));
        at(c,640,760,1,0,()=>cross(c,{u:crossU(t,wM)}));
      } else {
        const bx=lerp(1640,540,ss(wA,wA+0.28,t));
        at(c,bx,260,1,0,()=>bar(c,'ANSWER 2 | THE TOILET'));
        at(c,660,800,1,0,()=>toilet(c));
        at(c,660,800,1,0,()=>cross(c,{u:crossU(t,wP)}));
      }
      hostAt(c,t,230,pose);
    });
  },

  3:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const wD=W('drop');
    const u=ss(beat.start,beat.start+0.35,t);
    cam(c,540,960,zoomAt(beat,t),()=>{
      screenAt(c,u);
      c.save();c.beginPath();c.rect(138,238,844,624);c.clip();
      for(const [x,y] of RING) at(c,x,y,.8,0,()=>cell(c,{}));
      const cs=.8*(1+0.25*pop(t,wD,.4));
      at(c,560,530,cs,0,()=>cell(c,{}));
      const lp=pop(t,wD+.28,.3);
      if(lp>0) at(c,560,612,lp,0,()=>{
        box(c,0,0,126,58,18,{fill:'#F7DC82',stroke:INK,w:8});
        text(c,'OIL',0,2,{size:38,weight:800,color:INK});
      });
      c.restore();
      hostAt(c,t,230,'point');
    });
  },

  4:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const wL=W('let');
    const CX=[320,480,640,800], CY=380;
    cam(c,540,960,zoomAt(beat,t),()=>{
      screenAt(c,1);
      c.save();c.beginPath();c.rect(138,238,844,624);c.clip();
      for(const x of CX) at(c,x,CY,.55,0,()=>cell(c,{}));
      at(c,560,705,1,0,()=>vessel(c,{t}));
      const fall=.42, flow=.95;
      for(let ci=0;ci<4;ci++)for(let j=0;j<3;j++){
        const e=wL+ci*.16+j*.38, d=t-e;
        if(d<0||d>fall+flow)continue;
        if(d<fall){
          const uu=d/fall;
          drop(c,CX[ci],lerp(470,655,uu*uu),.72);
        } else {
          const uu=(d-fall)/flow;
          drop(c,lerp(CX[ci],950,uu),712+Math.sin(uu*7+ci*1.7)*30,.78*(1-ss(.86,1,uu)));
        }
      }
      c.restore();
      hostAt(c,t,230,'point');
    });
  },

  5:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const wB=W('burn'), wO=W('oxygen');
    const burn=ss(wB,wB+.5,t)*.8;
    cam(c,540,960,zoomAt(beat,t),()=>{
      at(c,660,860,1,0,()=>{
        muscle(c,{t,burn});
        circ(c,-135,-5,13,{fill:INK});
        circ(c,-80,-5,13,{fill:INK});
        poly(c,[[-142,46],[-73,46]],{stroke:INK,w:9},false);
        c.save();c.lineCap='round';
        for(const L of [[-42,168,-50,226],[32,162,44,222]]){
          c.beginPath();c.moveTo(L[0],L[1]);c.lineTo(L[2],L[3]);
          c.strokeStyle=INK;c.lineWidth=28;c.stroke();
          c.strokeStyle='#EE9C7C';c.lineWidth=14;c.stroke();
        }
        c.restore();
        oval(c,-52,236,28,13,{fill:'#1F1F1F',stroke:INK,w:8});
        oval(c,46,232,28,13,{fill:'#1F1F1F',stroke:INK,w:8});
      });
      for(let i=0;i<3;i++){
        const e=wB+i*.42, u=(t-e)/.68;
        if(u<=0||u>=1)continue;
        const x=lerp(420,548,u), y=lerp(1230,906,u)-130*Math.sin(Math.PI*u);
        const sc=.36*(1-ss(.8,1,u));
        if(sc>0.015) at(c,x,y,sc,Math.sin(u*Math.PI*2)*.3,()=>fat(c,{t}));
      }
      for(let i=0;i<9;i++){
        const e=wO+i*.16, u=(t-e)/.75;
        if(u<=0||u>=1)continue;
        const x=lerp(1130,860,u), y=lerp(700+(i%3-1)*150,870+(i%3-1)*60,u)-22*Math.sin(Math.PI*u);
        const sc=1-ss(.72,1,u);
        if(sc>0.02) o2(c,x,y,sc*1.5);
      }
      hostAt(c,t,230,'idle');
    });
  }

};
