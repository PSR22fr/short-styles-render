// Beats 1-5: blueprint shots for "where body fat goes"
import {at,ink,circ,oval,box,poly,text,cam,clamp,lerp,ss,pop,TAU} from './lib2.js';
import {bg,fat,cell,muscle,toilet,cross,vessel,badge,counter} from './kit.js';

const LINE='#EAF0FF', AMBER='#EDA355', CORAL='#E5555B', MINT='#5EEAD4';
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

function amberDrop(c,x,y,r,alpha){
  c.save(); c.globalAlpha*=clamp(alpha,0,1);
  circ(c,x,y,r,{stroke:AMBER,w:4,fill:'rgba(237,163,85,.55)'});
  circ(c,x,y,r*.34,{fill:AMBER});
  c.restore();
}

function hexPts(cx,cy,R){
  const pts=[[cx,cy]];
  for(let i=1;i<7;i++){const a=(i-1)*Math.PI/3; pts.push([cx+Math.cos(a)*R, cy+Math.sin(a)*R])}
  return pts;
}

export const shots={
  1:(c,t,beat,p,W)=>{
    const wWhere=W('Where');
    bg(c,t,beat.id);
    const zoom=1+.035*ss(0,beat.end,t);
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
      const an=-Math.PI/2+.45*Math.sin(t*2.4);
      c.beginPath(); c.moveTo(540,1275); c.lineTo(540+Math.cos(an)*50,1275+Math.sin(an)*50);
      ink(c,{stroke:AMBER,w:5});
      circ(c,540,1275,9,{fill:LINE});

      for(let i=0;i<10;i++){
        const row=4-Math.floor(i/2), side=i%2;
        const x=540+(side?92:-92), y=1086-row*98;
        const tv=wWhere+.05+i*.072;
        if(t<tv) at(c,x,y,.9,0,()=>fat(c,{t}));
        else ghostFat(c,x,y,.9);
      }

      at(c,540,404,1,0,()=>counter(c,Math.max(0,10-Math.max(0,Math.floor((t-wWhere-.05)/.072)+1)).toFixed(1)+' KG',null,AMBER));

      const qAt=wWhere+.74;
      if(t>=qAt){
        const s=pop(t,qAt,.32);
        at(c,540,850,s,0,()=>text(c,'?',0,0,{size:280,font:MONO,color:AMBER,weight:700}));
      }
    });
  },

  2:(c,t,beat,p,W)=>{
    const wMuscle=W('muscle'), wAnd=W('And'), wPoop=W('poop');
    bg(c,t,beat.id);
    const zoom=1+.045*ss(beat.start,beat.end,t);
    cam(c,540,960,zoom,()=>{
      if(t<wAnd){
        at(c,540,330,appear(t,beat.start),0,()=>badge(c,'GUESS 1: MUSCLE',LINE));
        at(c,600,785+4*Math.sin(t*2),1.25,0,()=>muscle(c,{t}));
        const u=ss(wMuscle,wMuscle+.3,t);
        if(u>0) at(c,560,795,1.15,0,()=>cross(c,{u}));
      } else {
        at(c,540,330,appear(t,wAnd),0,()=>badge(c,'GUESS 2: TOILET',LINE));
        at(c,560,785+4*Math.sin(t*2),1.2,0,()=>toilet(c));
        const u=ss(wPoop,wPoop+.3,t);
        if(u>0) at(c,560,795,1.15,0,()=>cross(c,{u}));
      }
    });
  },

  3:(c,t,beat,p,W)=>{
    const wDrop=W('drop');
    bg(c,t,beat.id);
    const zoom=1+.1*ss(beat.start,beat.end,t);
    const cx=540, cy=820, cs=.74, pts=hexPts(cx,cy,235);
    cam(c,540,960,zoom,()=>{
      for(const [x,y] of pts) at(c,x,y,cs,0,()=>cell(c,{fill:.62,t}));
      const u=ss(wDrop,wDrop+.25,t);
      if(u>0){
        const y0=cy-125*cs, y1=374;
        c.save(); c.globalAlpha*=.8; c.strokeStyle=LINE; c.lineWidth=3.5; c.lineCap='round';
        c.beginPath(); c.moveTo(cx,y0); c.lineTo(cx,lerp(y0,y1,u)); c.stroke(); c.restore();
        circ(c,cx,y0,7,{fill:LINE});
      }
      if(t>=wDrop) at(c,540,330,appear(t,wDrop),0,()=>badge(c,'OIL DROP',AMBER));
    });
  },

  4:(c,t,beat,p,W)=>{
    const wLet=W('let');
    bg(c,t,beat.id);
    const zoom=1+.05*ss(beat.start,beat.end,t);
    const cx=540, cy=520, cs=.46, rr=125*cs;
    const fill=lerp(1,.7,ss(beat.start,beat.end,t));
    const pts=hexPts(cx,cy,150);
    const paths=pts.map(([x,y])=>({s:[x,y+rr], e:[540+(x-540)*.55,1130], cp:[x,1130]}));
    cam(c,540,960,zoom,()=>{
      for(const [x,y] of pts) at(c,x,y,cs,0,()=>cell(c,{fill,t}));
      at(c,540,1130,1,0,()=>vessel(c,{t}));

      const pa=ss(wLet,wLet+.35,t);
      if(pa>0){
        c.save(); c.strokeStyle=AMBER; c.globalAlpha*=.42*pa; c.lineWidth=3;
        c.lineCap='round'; c.setLineDash([14,12]);
        for(const {s,e,cp} of paths){
          c.beginPath(); c.moveTo(s[0],s[1]); c.quadraticCurveTo(cp[0],cp[1],e[0],e[1]);
          c.lineTo(1140,1130); c.stroke();
        }
        c.restore();
      }

      const D=1.15;
      for(let i=0;i<paths.length;i++){
        const {s,e,cp}=paths[i];
        for(let k=0;k<3;k++){
          const u=(t-(wLet+.05+i*.045+k*.52))/D;
          if(u<=0||u>=1) continue;
          let dx,dy;
          if(u<=.6){
            const q=u/.6, m=1-q;
            dx=m*m*s[0]+2*m*q*cp[0]+q*q*e[0];
            dy=m*m*s[1]+2*m*q*cp[1]+q*q*e[1];
          }else{
            dx=lerp(e[0],1140,(u-.6)/.4); dy=1130;
          }
          amberDrop(c,dx,dy,21,Math.min(1,u*8,(1-u)*6));
        }
      }
    });
  },

  5:(c,t,beat,p,W)=>{
    const wBurn=W('burn'), wO2=W('oxygen');
    bg(c,t,beat.id);
    const zoom=1+.045*ss(beat.start,beat.end,t);
    const burn=ss(wBurn,wBurn+.9,t);
    cam(c,540,960,zoom,()=>{
      at(c,600,805+3*Math.sin(t*1.8),1.25,0,()=>muscle(c,{burn,t}));

      const lanesA=[-80,40,-20,70,10];
      for(let k=0;k<5;k++){
        const u=(((t-beat.start)+k*.24)%1.3)/1.05;
        if(u>=1) continue;
        const x=lerp(-40,330,u), y=805+lanesA[k]+10*Math.sin(t*3+k);
        amberDrop(c,x,y,24,Math.min(1,u*8,(1-u)*5));
      }

      if(t>=wO2){
        const lanesB=[-70,30,-10,60];
        for(let k=0;k<4;k++){
          const u=(((t-wO2)+k*.22)%.9)/.8;
          if(u>=1) continue;
          const x=lerp(1120,760,u), y=800+lanesB[k]*1.6+8*Math.sin(t*2.5+k*1.3);
          c.save(); c.globalAlpha*=clamp(Math.min(1,u*8,(1-u)*5),0,1);
          circ(c,x-30,y,26,{stroke:MINT,w:4,fill:'rgba(94,234,212,.14)'});
          circ(c,x+30,y,26,{stroke:MINT,w:4,fill:'rgba(94,234,212,.14)'});
          text(c,'O2',x,y+58,{size:34,font:MONO,color:MINT,weight:700});
          c.restore();
        }
        at(c,540,330,appear(t,wO2),0,()=>badge(c,'FAT + OXYGEN',AMBER));
      }
    });
  }
};
