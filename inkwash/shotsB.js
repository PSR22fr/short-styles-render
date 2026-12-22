import {clamp,lerp,ss,pop,rnd,TAU,at,ink,circ,oval,box,poly,text} from './lib2.js';
import {bg,room,night,layers,fat,cell,water,co2,person,gent} from './kit.js';
const INK='#2a1a10',CREAM='#F1E3C2',CRIM='#A3302B',OCHRE='#B5651D',TEAL='#3F6B69',SEPIA='#C9A26B';

function dust(c,t,n=16){
  for(let i=0;i<n;i++){const x=((rnd(i+3)*1080+t*(14+rnd(i+9)*18)*(i%2?1:-1))%1080+1080)%1080,y=((rnd(i+33)*1100+t*(8+rnd(i+19)*12))%1100+1100)%1100+180;
    circ(c,x,y,2+rnd(i+7)*3,{fill:`rgba(241,227,194,${.25+rnd(i+11)*.25})`})}
}
function flick(c,t,x,y,r,base=.12){
  const a=base+.07*Math.sin(t*11)+.04*Math.sin(t*23+1),g=c.createRadialGradient(x,y,10,x,y,r);
  g.addColorStop(0,`rgba(255,210,130,${a})`);g.addColorStop(1,'rgba(255,210,130,0)');
  c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
}
function glow(c,x,y,r,rgb,a){
  const g=c.createRadialGradient(x,y,r*.06,x,y,r);
  g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.55,`rgba(${rgb},${a*.45})`);g.addColorStop(1,`rgba(${rgb},0)`);
  c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
}
function puff(c,x,y,rx,ry,a,seed,t){
  c.save();c.globalAlpha=clamp(a,0,1);c.fillStyle=CREAM;c.beginPath();
  c.ellipse(x+Math.sin(t*1.4+seed)*12,y+Math.cos(t*1.1+seed*2)*9,Math.max(1,rx),Math.max(1,ry),seed,0,TAU);c.fill();
  c.globalAlpha=clamp(a*.45,0,1);c.fillStyle=SEPIA;c.beginPath();
  c.ellipse(x-8+Math.sin(t*1.1+seed)*10,y+6+Math.cos(t*.8+seed)*8,Math.max(1,rx*.6),Math.max(1,ry*.6),seed,0,TAU);c.fill();
  c.restore();
}
function drop(c,x,y,s,a){
  c.save();c.globalAlpha=clamp(a,0,1);c.translate(x,y);c.scale(s,s);
  c.beginPath();c.moveTo(0,-24);c.bezierCurveTo(14,-8,22,4,22,16);c.bezierCurveTo(22,30,12,38,0,38);c.bezierCurveTo(-12,38,-22,30,-22,16);c.bezierCurveTo(-22,4,-14,-8,0,-24);c.closePath();
  c.fillStyle='#6f9fbf';c.fill();c.strokeStyle=INK;c.lineWidth=6;c.lineJoin='round';c.stroke();
  oval(c,-7,14,5,10,{fill:'rgba(241,227,194,.55)'});c.restore();
}
function flameSmall(c,x,y,s,t,i){
  const w=1+.12*Math.sin(t*9+i*2),h=1+.2*Math.sin(t*11+i);
  c.save();c.translate(x,y);c.scale(s*w,s*h);
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-38,0,-46,-52,-16,-84);c.bezierCurveTo(-16,-52,-4,-46,0,-104);
  c.bezierCurveTo(12,-66,38,-62,30,-24);c.bezierCurveTo(28,-8,20,0,0,0);c.closePath();
  c.fillStyle=i%2?'#e07a24':'#c8421c';c.fill();c.strokeStyle=INK;c.lineWidth=6;c.lineJoin='round';c.stroke();
  c.beginPath();c.moveTo(0,-6);c.bezierCurveTo(-16,-6,-18,-32,-6,-52);c.bezierCurveTo(-2,-34,10,-34,10,-18);c.bezierCurveTo(10,-10,6,-6,0,-6);c.closePath();
  c.fillStyle='#f6d264';c.fill();c.restore();
}
function jar(c,x,baseY,t,label,draw){
  const d=q=>{q.beginPath();q.moveTo(x-155,baseY-58);q.lineTo(x-155,baseY-286);q.bezierCurveTo(x-155,baseY-408,x+155,baseY-408,x+155,baseY-286);q.lineTo(x+155,baseY-58);q.closePath()};
  c.save();d(c);c.fillStyle='rgba(196,224,218,.20)';c.fill();c.clip();
  for(let k=0;k<4;k++)puff(c,x-70+k*50,baseY-150+Math.sin(t*1.2+k)*30,86,58,.13,k+1,t);
  draw();c.restore();
  d(c);c.strokeStyle=INK;c.lineWidth=9;c.lineJoin='round';c.stroke();
  c.save();c.globalAlpha=.55;c.strokeStyle=CREAM;c.lineWidth=12;c.lineCap='round';
  c.beginPath();c.moveTo(x-118,baseY-290);c.bezierCurveTo(x-116,baseY-340,x-74,baseY-368,x-34,baseY-374);c.stroke();c.restore();
  box(c,x,baseY-54,360,44,14,{fill:'#3a2416',stroke:INK,w:9});
  box(c,x,baseY-388,64,34,10,{fill:'#5a4030',stroke:INK,w:8});
  circ(c,x,baseY-416,20,{fill:SEPIA,stroke:INK,w:8});
  const tx=x+(x<540?-40:40),ty=600;
  c.beginPath();c.moveTo(x,baseY-426);c.quadraticCurveTo(x+(x<540?-40:40),baseY-500,tx,ty-36);
  c.strokeStyle=INK;c.lineWidth=5;c.lineCap='round';c.stroke();
  at(c,tx,ty,1,(x<540?-.1:.1),()=>{
    box(c,0,0,190,76,12,{fill:CREAM,stroke:INK,w:8});
    circ(c,0,-22,7,{fill:'#3a2416'});
    text(c,label,0,10,{size:36,color:INK,weight:800});
  });
}
function nightEdges(c,t,kind=0){
  c.fillStyle='#0d1a1c';
  if(kind===0){
    c.beginPath();c.moveTo(-60,180);c.lineTo(140,180);c.bezierCurveTo(100+Math.sin(t*1.4)*18,500,150,900,110,1400);c.lineTo(-60,1400);c.closePath();c.fill();
    c.beginPath();c.moveTo(1150,300);c.bezierCurveTo(1020,420,1010+Math.sin(t*1.2)*20,760,1040,1040);c.bezierCurveTo(1010,1220,1080,1340,1030,1440);c.lineTo(1150,1440);c.closePath();c.fill();
    for(let k=0;k<3;k++)oval(c,1020+Math.sin(t*1.5+k)*16,560+k*230,88,50,{fill:'#0d1a1c'},.4+k*.1);
  }else{
    c.beginPath();c.roundRect(-80,220,200,1240,50);c.fill();
    c.beginPath();c.roundRect(960,220,200,1240,50);c.fill();
    oval(c,90+Math.sin(t*1.3)*18,420,130,200,{fill:'#0d1a1c'});
    oval(c,990+Math.sin(t*1.1+1)*18,420,130,200,{fill:'#0d1a1c'});
  }
}

export const shots={
  6:(c,t,beat,p,W)=>{
    const wW=W('water'),wC=W('carbon');room(c,t);
    const px=lerp(-40,40,p),zoom=1+.1*p;
    layers(c,px,zoom,
      cc=>{dust(cc,t,16);flick(cc,t,170,760,420,.14);glow(cc,540,880,560,'255,214,150',.16+.03*Math.sin(t*2))},
      cc=>{
        box(cc,540,1170,1180,96,18,{fill:'#3a2416',stroke:INK,w:9});
        for(let k=0;k<4;k++){cc.strokeStyle='rgba(241,227,194,.12)';cc.lineWidth=5;cc.beginPath();cc.moveTo(60,1140+k*20);cc.bezierCurveTo(380,1130+k*22,720,1150+k*18,1020,1138+k*20);cc.stroke()}
        box(cc,200,1330,90,260,14,{fill:'#2a1a10',stroke:INK,w:9});
        box(cc,880,1330,90,260,14,{fill:'#2a1a10',stroke:INK,w:9});
        jar(cc,310,1115,t,'WATER',()=>{
          if(t>=wW){const s=1.7*pop(t,wW,.45);at(cc,310,930+Math.sin(t*1.8)*4,s,Math.sin(t*1.3)*.04,()=>water(cc))}
        });
        jar(cc,770,1115,t,'CO2',()=>{
          if(t>=wC){const s=1.3*pop(t,wC,.45);at(cc,770,950+Math.sin(t*1.7+1)*4,s,Math.sin(t*1.2)*.03,()=>co2(cc))}
        });
      },
      cc=>{
        cc.fillStyle='#170f09';
        cc.beginPath();cc.moveTo(-60,200);cc.lineTo(160,200);cc.bezierCurveTo(110+Math.sin(t*1.3)*14,520,150,860,100,1120);cc.lineTo(-60,1120);cc.closePath();cc.fill();
        cc.beginPath();cc.moveTo(1140,260);cc.bezierCurveTo(1000,340,980+Math.sin(t*1.2)*16,640,1010,900);cc.bezierCurveTo(990,1080,1060,1220,1020,1420);cc.lineTo(1140,1420);cc.closePath();cc.fill();
        oval(cc,1000+Math.sin(t*1.4)*10,560,70,120,{fill:'#170f09'});
      }
    );
  },
  7:(c,t,beat,p,W)=>{
    const wS=W('sweat'),wP=W('pee'),wB=W('breath');night(c,t);
    const px=lerp(-40,40,p),zoom=1+.1*p;
    layers(c,px,zoom,
      cc=>{dust(cc,t,20);glow(cc,760,400,300,'241,227,194',.18)},
      cc=>{
        const br=t>=wB?clamp(.25+.15*Math.sin(t*2.2),0,1):.06;
        if(t>=wB){
          for(let k=0;k<4;k++){const lt=t-wB-k*.26;if(lt<0)continue;const ph=(lt%1.4)/1.4;
            puff(cc,540+40*ph+70*ph*ph,535-90*ph,55+60*ph,44+46*ph,.26*Math.sin(Math.PI*ph),k+2,t)}
        }
        at(cc,540,820,.88,0,()=>person(cc,{breath:br,lungs:0,t}));
        if(t>=wS){
          for(let k=0;k<3;k++){const lt=t-wS-k*.22;if(lt<0)continue;const ph=(lt%1.25)/1.25;
            const sx=540+(k===1?14:(k?74:-74)),sy=lerp(372,545,ph);
            drop(cc,sx+Math.sin(ph*5+k)*6,sy,.62,.95*Math.sin(Math.PI*clamp(ph*1.05,0,1)))}
        }
        if(t>=wP){
          for(let k=0;k<4;k++){const lt=t-wP-k*.2;if(lt<0)continue;const ph=(lt%1.1)/1.1;
            drop(cc,540+(k===0?-46:k===2?58:k===1?-8:26),lerp(1240,1376,ph),.66,.95*Math.sin(Math.PI*ph))}
        }
      },
      cc=>nightEdges(cc,t,0)
    );
  },
  8:(c,t,beat,p,W)=>{
    const wO=W('only'),wL=W('lungs');night(c,t);
    const px=lerp(-40,40,p),zoom=1+.1*p,ps=lerp(.82,1.07,p);
    const hl=ss(0,1,(t-wO)/.7),pulse=t>=wL?.5+.5*Math.sin((t-wL)*9):0;
    const br=clamp(.3+.45*hl+(t>=wL?.28*pulse:0),0,1);
    const mx=540,my=820-330*ps,cy=820+20*ps;
    layers(c,px,zoom,
      cc=>{dust(cc,t,20);glow(cc,760,400,300,'241,227,194',.18)},
      cc=>{
        if(hl>0){glow(cc,mx,cy,230*(1+.12*pulse),'255,150,110',(.14+.24*hl)*(1+.3*pulse));
          for(let k=0;k<3;k++)glow(cc,mx+(k-1)*90,cy,120*(1+.1*pulse),'241,150,120',.1*hl)}
        at(cc,mx,820,ps,0,()=>person(cc,{breath:br,lungs:hl,t}));
        for(let k=0;k<5;k++){
          const lt=(t+k*.62)%2.5,u=lt/2.5,ex=1-ss(.7,1,u),ey=ss(0,.85,u);
          const x=lerp(mx+30,880,ey),y=lerp(my-10,300,ey)+Math.sin(u*6+k)*26,a=Math.sin(Math.PI*u)*.85;
          const rx=44+70*u,ry=32+46*u;
          puff(cc,x,y,rx,ry,a*.26,k+1,t);
          at(cc,x,y,(.34+.16*u)*pop(Math.min(t,lt+.3),0,.2),Math.sin(t*2+k)*.5,()=>co2(cc));
          if(ex>0&&false)void ex;
        }
      },
      cc=>nightEdges(cc,t,1)
    );
  },
  9:(c,t,beat,p,W)=>{
    const wB=W('breathe'),wM=W('more');night(c,t);
    const px=lerp(-40,40,p),zoom=1+.1*p,g=ss(0,1,(t-wB)/1.2);
    layers(c,px,zoom,
      cc=>{dust(cc,t,20);glow(cc,760,400,300,'241,227,194',.18)},
      cc=>{
        if(t>=wB){
          const n=9;
          for(let k=0;k<n;k++){const a=(k+.5)/n,ax=lerp(430,900,a),ay=lerp(930,430,a)+Math.sin(t*1.6+k)*26;
            const r=(60+120*a)*(.4+.6*g)*(1+.06*Math.sin(t*1.8+k));
            puff(cc,ax,ay,r*1.5,r*1.05,(.28+.08*Math.sin(t*1.3+k))*(.35+.65*g),k+4,t);
            if(k%3===1&&g>.4)at(cc,ax,ay,.42*g,.3*Math.sin(t+k),()=>co2(cc));
          }
          glow(cc,690,690,420,'255,226,180',.18*g);
        }
        at(cc,330,1390,.68,0,()=>gent(cc,{face:'blow',t}));
        oval(cc,745,1372,220,26,{fill:'rgba(42,26,16,.28)'});
        const span=Math.max(.12,(beat.end-wB-.4)/15);
        for(let i=0;i<10;i++){
          const row=(9-i)>>1,col=i%2;
          const x=745+(col?90:-90)+(row%2?8:-8),by=1336-row*102;
          if(i>=8){
            at(cc,x,by+Math.sin(t*1.6+i)*3,.8,Math.sin(t*1.1+i)*.03,()=>fat(cc,{t}));
          }else{
            const ti=wB+.1+i*span,u=ss(0,1,(t-ti)/.45);
            if(u>=1){
              const ph=((t-ti)%1.6)/1.6;
              puff(cc,x+40*ph,by-120*ph,46+55*ph,38+42*ph,.22*Math.sin(Math.PI*ph),i+1,t);
              continue;
            }
            if(u>0){cc.save();cc.globalAlpha=1-u;
              at(cc,x+Math.sin(u*3+i)*22,by-120*ss(0,1,u),.8*(1-.15*u),.15*Math.sin(u*3+i),()=>fat(cc,{t}));cc.restore();
              puff(cc,x,by-60*u,52+40*u,42+30*u,.18*u,i+3,t);
            }else at(cc,x,by+Math.sin(t*1.6+i)*3,.8,Math.sin(t*1.1+i)*.03,()=>fat(cc,{t}));
          }
        }
      },
      cc=>nightEdges(cc,t,1)
    );
    return {big:'8.4 KG',bigAt:wM};
  },
  10:(c,t,beat,p,W)=>{
    const wSh=W('shrink'),wWt=W('wait');
    const g=c.createLinearGradient(0,-300,0,2300);
    g.addColorStop(0,'#1c0808');g.addColorStop(.5,'#4d1513');g.addColorStop(1,'#2a0c0b');
    c.fillStyle=g;c.fillRect(-300,-300,1700,2600);
    const px=lerp(-40,40,p),zoom=1+.1*p;
    const sh=ss(0,1,(t-wSh)/.85),f=1-.85*sh;
    const wf=t-wWt,fl=wf>0&&wf<1.15?Math.sin(Math.PI*clamp(wf/1.15,0,1))*(.55+.45*Math.sin(t*26))*.4:0;
    layers(c,px,zoom,
      cc=>{
        dust(cc,t,22);
        glow(cc,540,880,620,'163,48,43',.12+.16*f+.03*Math.sin(t*2));
        for(let k=0;k<4;k++)oval(cc,200+k*250,560+(k%2)*460,190,90,{fill:`rgba(163,48,43,${.07+.06*f})`});
      },
      cc=>{
        const pts=[[540,560],[790,720],[780,1030],[540,1180],[300,1030],[290,720]];
        pts.forEach((pt,i)=>{
          const bob=Math.sin(t*1.7+i*1.3)*8,sc=.56+.02*Math.sin(t*2.1+i);
          const x=pt[0],y=pt[1]+bob;
          glow(cc,x,y,190*(.35+.65*f)+70*fl*(i===1?1:0),'255,190,110',(.07+.22*f+fl*(i===1?1.0:.45))*(1+.08*Math.sin(t*3+i)));
          at(cc,x,y,sc,0,()=>cell(cc,{fill:f,t}));
          if(false){const fs=(.42+.5*f*(1+.1*Math.sin(t*8+i)))*(i===1?1+.5*fl:1);
            flameSmall(cc,x,y-96*sc*0+96*sc*-1-14,fs*1.15,t,i)}
        });
        if(fl>0)glow(cc,540,880,300,'255,210,140',.12*fl);
      },
      cc=>{
        cc.fillStyle='#120707';
        cc.beginPath();cc.moveTo(-70,200);cc.lineTo(180,200);cc.bezierCurveTo(120+Math.sin(t*1.2)*16,520,160,880,105,1180);cc.lineTo(105,1400);cc.lineTo(-70,1400);cc.closePath();cc.fill();
        cc.beginPath();cc.moveTo(1150,240);cc.bezierCurveTo(1000,360,975+Math.sin(t*1.15)*18,700,1010,960);cc.bezierCurveTo(990,1160,1070,1280,1020,1420);cc.lineTo(1150,1420);cc.closePath();cc.fill();
        for(let k=0;k<4;k++)oval(cc,1000-k*16+Math.sin(t*1.3+k)*12,520+k*230,80,44,{fill:'#120707'},.4);
      }
    );
  },
  11:(c,t,beat,p,W)=>{
    room(c,t);const tt=(1-p)*1.6;
    const px=-40,zoom=1;
    layers(c,px,zoom,
      cc=>{dust(cc,tt,16);flick(cc,tt,170,760,420,.14)},
      cc=>{
        at(cc,330,1390,.68,0,()=>gent(cc,{face:'calm',t:tt}));
        oval(cc,780,1388,200,26,{fill:'rgba(42,26,16,.28)'});
        for(let row=0;row<5;row++)for(let col=0;col<2;col++){
          const i=row*2+col,x=780+(col?92:-92)+(row%2?8:-8),by=1390-52-row*106;
          const u=ss(0,1,(p-.02-i*.045)/.2);
          if(u<=0)continue;
          if(u>=1){at(cc,x,by,.8,0,()=>fat(cc,{t:tt}));continue}
          cc.save();cc.globalAlpha=u;
          at(cc,x+Math.sin((1-u)*3+i)*22,by-50*(1-u),.8*(.92+.08*u),(1-u)*.12*Math.sin(2+i),()=>fat(cc,{t:tt}));
          cc.restore();
        }
      },
      cc=>{
        cc.fillStyle='#1f120b';
        cc.beginPath();cc.moveTo(-60,620);cc.lineTo(120,620);cc.lineTo(90,300);cc.lineTo(30,300);cc.closePath();cc.fill();
        cc.fillRect(-60,620,70,780);
        cc.translate(150,0);cc.beginPath();cc.moveTo(1160,300);cc.bezierCurveTo(1040,360,980+Math.sin(tt*1.5)*20,560,1000,780);cc.bezierCurveTo(960,980,1060,1120,990,1400);cc.lineTo(1160,1400);cc.closePath();cc.fill();
        for(let k=0;k<4;k++)oval(cc,980-k*18+Math.sin(tt*1.3+k)*14,500+k*220,90,46,{fill:'#1f120b'},.5);
      }
    );
    return {big:'10 KG',bigAt:beat.start};
  }
};
