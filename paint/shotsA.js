import {at,cam,text,circ,oval,box,ink,lerp,clamp,ss} from './lib2.js';
import {bg,fat,cell,muscle,toilet,cross,vessel,banner,dude} from './kit.js';

const FONT="'Comic Sans MS',Comic Sans MS,cursive";
const RED='#E53935', YEL='#FFD54F';

function callout(c,s,x,y,color,rot=0,size=96){
  text(c,s,x,y,{size,weight:700,font:FONT,color,stroke:'#000',sw:22,rot});
}

function happyFace(c,t,i){
  const bl=Math.sin(t*2.2+i*1.7)>0.955;
  for(const s of [-1,1]){
    if(bl){
      c.beginPath();c.moveTo(s*34-14,-40);c.lineTo(s*34+14,-40);ink(c,{stroke:'#111',w:6});
    }else{
      circ(c,s*34,-40,15,{fill:'#FFF',stroke:'#111',w:5});
      circ(c,s*34+(s<0?4:0)+2*Math.sin(t*2+i),-38,6,{fill:'#111'});
    }
  }
  c.beginPath();c.moveTo(-36,10);c.quadraticCurveTo(0,48,36,10);ink(c,{stroke:'#111',w:6});
}

function flame(c,x,base,w,h,t,ph,fill){
  const f=1+0.14*Math.sin(t*17+ph)+0.06*Math.sin(t*29+ph*1.7);
  const tx=x+14*Math.sin(t*13+ph*2.3);
  const hh=h*f;
  c.beginPath();
  c.moveTo(x-w/2,base);
  c.bezierCurveTo(x-w*.62,base-hh*.42,x-w*.18,base-hh*.68,tx,base-hh);
  c.bezierCurveTo(x+w*.22,base-hh*.62,x+w*.6,base-hh*.38,x+w/2,base);
  c.closePath();
  ink(c,{fill,stroke:'#111',w:4});
}

function o2ball(c,x,y){
  circ(c,x,y,36,{fill:'#29B6F6',stroke:'#111',w:5});
  oval(c,x-12,y-15,10,6,{fill:'rgba(255,255,255,.5)'},-.4);
  text(c,'O2',x,y+2,{size:30,weight:700,font:FONT,color:'#FFF'});
}

export const shots = {
  1:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const where=W("Where");
    const shocked=t>=where;
    const shake=shocked?6*Math.sin(t*42):0;
    at(c,300+shake,1390,1,0,()=>dude(c,{face:shocked?'shock':'smug',t}));
    let n=0;
    for(let r=0;r<5;r++){
      for(let col=0;col<2;col++){
        const i=n++;
        const ti=where+0.075*i;
        if(t>=ti) continue;
        const sc=t>=ti-0.07?0.35:1;
        const x=760+(col?100:-100);
        const y=1310-r*162;
        const wobY=4*Math.sin(t*5+i*1.3);
        const rot=(col?1:-1)*0.05*Math.sin(t*4+i*0.9);
        at(c,x,y+wobY,sc,rot,()=>fat(c,{t:t+i*0.37}));
      }
    }
    callout(c,'10 KG',760,560,RED,-0.16,100);
    banner(c,'10 KG OF FAT');
  },

  2:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const wm=W("muscle"), wa=W("And"), wp=W("poop");
    if(t<wa){
      at(c,540,780,1.1,0.03*Math.sin(t*6),()=>muscle(c,{burn:0.14+0.1*Math.sin(t*6),t}));
      if(t>=wm) at(c,540,780,1.1,0,()=>cross(c,{u:1}));
    }else{
      c.save();
      c.fillStyle='#DDF3D5';c.fillRect(14,206,1052,1214);
      c.fillStyle='#CDEBC3';
      [[1,2],[4,5],[7,1],[2,8],[8,9],[5,3]].forEach(([i,j])=>{c.fillRect(14+i*105.2,206+j*110.4,105.2,110.4)});
      c.strokeStyle='#A9D6A0';c.lineWidth=5;
      for(let x=14;x<=1066;x+=105.2){c.beginPath();c.moveTo(x,206);c.lineTo(x,1420);c.stroke()}
      for(let y=206;y<=1420;y+=110.4){c.beginPath();c.moveTo(14,y);c.lineTo(1066,y);c.stroke()}
      c.strokeStyle='#111';c.lineWidth=5;c.strokeRect(14,206,1052,1214);
      c.restore();
      at(c,540,820,1.3,0,()=>toilet(c));
      if(t>=wp) at(c,540,820,1.25,0,()=>cross(c,{u:1}));
    }
    at(c,180,1390,0.6,0,()=>dude(c,{face:'confused',t}));
    banner(c,'WRONG ANSWERS');
  },

  3:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const drop=W("drop");
    const zoom=(1+0.018*p)*(t>=drop?1.6:1);
    c.save();
    c.fillStyle='#F9D3E3';c.fillRect(0,205,1080,1220);
    c.strokeStyle='#E59AB8';c.lineWidth=6;c.strokeRect(3,208,1074,1214);
    c.restore();
    const cells=[[540,820,1.15],[870,820,1.1],[705,1106,1.1],[375,1106,1.1],[210,820,1.1],[375,534,1.1],[705,534,1.1]];
    cam(c,540,820,zoom,()=>{
      cells.forEach(([x,y,s],i)=>{
        const yy=y+5*Math.sin(t*2.4+i*1.5);
        at(c,x,yy,s,0,()=>{
          cell(c,{fill:0.95+0.05*Math.sin(t*2+i),t});
          happyFace(c,t,i);
        });
      });
    });
    if(t>=drop) callout(c,'OIL',540,690,YEL,-0.12,100);
    banner(c,'FAT CELLS');
  },

  4:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const letT=W("let");
    const cellXs=[108,324,540,756,972];
    cam(c,540,960,1+0.015*p,()=>{
      cellXs.forEach((x,i)=>at(c,x,540+4*Math.sin(t*2+i),0.8,0,()=>cell(c,{fill:0.6,t})));
      at(c,540,1150,1,0,()=>vessel(c,{t}));
      const src=[1,3,0,4,2,1];
      for(let i=0;i<6;i++){
        const ti=letT+0.14*i;
        if(t<ti) continue;
        const dt=t-ti;
        const sx=cellXs[src[i]];
        const ex=sx+(i%2?40:-40);
        const u=clamp(dt/0.72,0,1);
        let x,y,sc,rot;
        if(u<1){
          x=lerp(sx,ex,u);
          y=lerp(590,1135,u)-170*Math.sin(Math.PI*u);
          sc=0.52;
          rot=(1-2*(i%2))*u*0.6;
        }else{
          const ft=dt-0.72;
          x=ex+160*ft;
          if(x>1140) continue;
          y=1135+6*Math.sin(t*5+i);
          sc=0.55;
          rot=0.1*Math.sin(t*4+i);
        }
        at(c,x,y,sc,rot,()=>fat(c,{t:t+i*0.4}));
      }
    });
    banner(c,'THE ESCAPE');
  },

  5:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const burn=W("burn"), oxy=W("oxygen");
    cam(c,540,960,1+0.015*p,()=>{
      for(let i=0;i<12;i++){
        const ti=burn+0.17*i;
        if(t<ti) continue;
        const u=(t-ti)/0.65;
        if(u>=1) continue;
        const x=lerp(-90,400,u);
        const y=lerp(920+((i%3)-1)*70,800+((i%2)-0.5)*60,u)-70*Math.sin(Math.PI*u);
        at(c,x,y,0.5,0.4*Math.sin(u*6+i),()=>fat(c,{t:t+i}));
      }
      for(let i=0;i<8;i++){
        const ti=oxy+0.18*i;
        if(t<ti) continue;
        const u=(t-ti)/0.6;
        if(u>=1) continue;
        const x=lerp(1170,720,u);
        const y=lerp(940+((i%3)-1)*70,810+((i%2)-0.5)*50,u)-60*Math.sin(Math.PI*u);
        o2ball(c,x,y);
      }
      box(c,560,430,150,180,10,{fill:'#8D8D8D',stroke:'#111',w:5});
      box(c,430,1228,60,58,10,{fill:'#8D8D8D',stroke:'#111',w:5});
      box(c,690,1228,60,58,10,{fill:'#8D8D8D',stroke:'#111',w:5});
      box(c,560,850,480,700,26,{fill:'#9E9E9E',stroke:'#111',w:5});
      c.save();c.strokeStyle='#8A8A8A';c.lineWidth=8;c.lineCap='round';
      c.beginPath();c.moveTo(360,600);c.lineTo(450,580);c.moveTo(690,1120);c.lineTo(760,1100);c.moveTo(355,1080);c.lineTo(430,1104);c.stroke();
      c.strokeStyle='#B5B5B5';c.beginPath();c.moveTo(650,560);c.lineTo(750,590);c.moveTo(660,660);c.lineTo(740,645);c.stroke();
      c.restore();
      for(let i=0;i<5;i++){for(const sx of [340,780])circ(c,sx,560+i*135,9,{fill:'#6E6E6E',stroke:'#111',w:3})}
      c.save();c.fillStyle='#2B1B17';c.strokeStyle='#111';c.lineWidth=6;
      c.beginPath();c.roundRect(405,700,310,210,40);c.fill();c.stroke();
      c.restore();
      const g=t>=burn?0.4+0.6*ss(burn,burn+0.5,t):0.4;
      const H=300*g;
      flame(c,480,895,140,H,t,0.3,'#F4511E');
      flame(c,560,895,150,H*1.08,t,1.7,'#FF7043');
      flame(c,640,895,140,H*.96,t,3.1,'#F4511E');
      flame(c,500,895,90,H*.65,t,0.9,'#FFB300');
      flame(c,560,895,100,H*.72,t,2.4,'#FFB300');
      flame(c,625,895,88,H*.6,t,4.0,'#FFB300');
      flame(c,530,895,58,H*.42,t,1.1,'#FFEE58');
      flame(c,595,895,58,H*.46,t,3.3,'#FFEE58');
      text(c,'MUSCLE',560,1035,{size:56,weight:700,font:FONT,color:'#FFF',stroke:'#111',sw:10});
    });
    banner(c,'THE FURNACE');
  }
};
