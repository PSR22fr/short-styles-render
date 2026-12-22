import {clamp,lerp,ss,pop,rnd,TAU,at,ink,circ,oval,box,poly} from './lib2.js';
import {bg,room,layers,gent,fat,cell,muscle,toilet,cross,vessel} from './kit.js';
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
function cellGlow(c,x,y,r,a){
  const g=c.createRadialGradient(x,y,r*.1,x,y,r);
  g.addColorStop(0,`rgba(255,214,120,${a})`);g.addColorStop(.6,`rgba(230,150,50,${a*.4})`);g.addColorStop(1,'rgba(230,150,50,0)');
  c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
}
function goldDrop(c,x,y,s){
  c.save();c.translate(x,y);c.scale(s,s);
  c.beginPath();c.moveTo(0,-30);c.bezierCurveTo(16,-10,26,6,26,18);c.bezierCurveTo(26,34,14,44,0,44);c.bezierCurveTo(-14,44,-26,34,-26,18);c.bezierCurveTo(-26,6,-16,-10,0,-30);c.closePath();
  c.fillStyle='#f0c35a';c.fill();c.strokeStyle=INK;c.lineWidth=6;c.lineJoin='round';c.stroke();
  oval(c,-8,16,6,12,{fill:'rgba(241,227,194,.55)'});c.restore();
}
function spiral(c,x,y,R,turns,rot,w,col){
  c.save();c.translate(x,y);c.rotate(rot);c.beginPath();
  const N=Math.ceil(turns*40);for(let i=0;i<=N;i++){const a=i/N*turns*TAU,r=R*i/N,px=Math.cos(a)*r,py=Math.sin(a)*r;i?c.lineTo(px,py):c.moveTo(px,py)}
  c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke();c.restore();
}
function flame(c,x,y,s,t,i){
  const w=1+.12*Math.sin(t*9+i*2),h=1+.18*Math.sin(t*11+i);
  c.save();c.translate(x,y);c.scale(s*w,s*h);
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-52,0,-64,-70,-22,-112);c.bezierCurveTo(-20,-70,-6,-62,0,-140);
  c.bezierCurveTo(16,-90,52,-84,42,-34);c.bezierCurveTo(40,-12,28,0,0,0);c.closePath();
  c.fillStyle=i%2?'#e07a24':'#c8421c';c.fill();c.strokeStyle=INK;c.lineWidth=7;c.lineJoin='round';c.stroke();
  c.beginPath();c.moveTo(0,-8);c.bezierCurveTo(-24,-8,-28,-44,-10,-70);c.bezierCurveTo(-4,-48,14,-48,14,-26);c.bezierCurveTo(14,-12,8,-8,0,-8);c.closePath();
  c.fillStyle='#f6d264';c.fill();c.restore();
}
function bankPath(c,s){
  if(s<0){c.moveTo(-140,860);c.bezierCurveTo(20,850,140,900,150,1010);c.bezierCurveTo(140,1100,210,1160,180,1260);c.bezierCurveTo(160,1330,110,1370,140,1400);c.lineTo(-140,1400)}
  else{c.moveTo(1220,860);c.bezierCurveTo(1060,850,940,900,930,1010);c.bezierCurveTo(940,1100,870,1160,900,1260);c.bezierCurveTo(920,1330,970,1370,940,1400);c.lineTo(1220,1400)}
  c.closePath();
}
function curtain(c,t){
  const sw=Math.sin(t*1.4)*20;c.fillStyle='#571a17';
  for(const s of [-1,1]){
    c.beginPath();
    if(s<0){c.moveTo(-80,0);c.lineTo(150+sw,0);c.bezierCurveTo(120+sw,420,200+sw,840,150+sw,1260);c.bezierCurveTo(190+sw,1460,110+sw,1660,160+sw,1800);c.lineTo(-80,1800)}
    else{c.moveTo(1160,0);c.lineTo(930-sw,0);c.bezierCurveTo(960-sw,420,880-sw,840,930-sw,1260);c.bezierCurveTo(890-sw,1460,970-sw,1660,920-sw,1800);c.lineTo(1160,1800)}
    c.closePath();c.fill();
    c.strokeStyle='rgba(42,26,16,.5)';c.lineWidth=16;
    for(let k=0;k<3;k++){const bx=s<0?30+k*40:1050-k*40;c.beginPath();c.moveTo(bx,0);c.bezierCurveTo(bx+sw*1.2,500,bx-sw,1000,bx+sw,1800);c.stroke()}
  }
}

export const shots={
  1:(c,t,beat,p,W)=>{
    const wW=W('Where');room(c,t);
    const px=lerp(-40,40,p),zoom=1+.1*p;
    layers(c,px,zoom,
      cc=>{dust(cc,t,16);flick(cc,t,170,760,420,.14)},
      cc=>{
        at(cc,330,1390,.68,0,()=>gent(cc,{face:t>=wW?'shock':'calm',t}));
        oval(cc,780,1388,200,26,{fill:'rgba(42,26,16,.28)'});
        for(let row=0;row<5;row++)for(let col=0;col<2;col++){
          const i=row*2+col,x=780+(col?92:-92)+(row%2?8:-8),by=1390-52-row*106;
          const u=ss(0,1,(t-wW-i*.055)/.65);if(u>=1)continue;
          cc.save();cc.globalAlpha=1-ss(.35,1,u);
          at(cc,x+Math.sin(u*3+i)*26,by-320*ss(0,1,u),.8,.12*Math.sin(u*3+i),()=>fat(cc,{t}));
          cc.restore();
        }
      },
      cc=>{
        cc.fillStyle='#1f120b';
        cc.beginPath();cc.moveTo(-60,620);cc.lineTo(120,620);cc.lineTo(90,300);cc.lineTo(30,300);cc.closePath();cc.fill();
        cc.fillRect(-60,620,70,780);
        cc.translate(150,0);cc.beginPath();cc.moveTo(1160,300);cc.bezierCurveTo(1040,360,980+Math.sin(t*1.5)*20,560,1000,780);cc.bezierCurveTo(960,980,1060,1120,990,1400);cc.lineTo(1160,1400);cc.closePath();cc.fill();
        for(let k=0;k<4;k++)oval(cc,980-k*18+Math.sin(t*1.3+k)*14,500+k*220,90,46,{fill:'#1f120b'},.5);
      }
    );
    return {big:'10 KG',bigAt:0};
  },
  2:(c,t,beat,p,W)=>{
    const wM=W('muscle'),wA=W('And'),wP=W('poop');room(c,t);
    const px=lerp(-40,40,p),zoom=1+.1*p;
    layers(c,px,zoom,
      cc=>{dust(cc,t,14);flick(cc,t,170,760,400,.13)},
      cc=>{
        box(cc,540,760,620,500,24,{fill:SEPIA,stroke:INK,w:9});
        box(cc,540,760,560,440,16,{fill:OCHRE,stroke:INK,w:7});
        box(cc,540,760,505,385,10,{fill:'#e9d3a4',stroke:INK,w:7});
        if(t<wA)at(cc,540,760,.56,0,()=>muscle(cc,{t}));
        else at(cc,540,760,.6*(.82+.18*pop(t,wA,.35)),0,()=>toilet(cc));
        for(const sx of [-1,1])for(const sy of [-1,1]){
          circ(cc,540+sx*290,760+sy*230,26,{fill:SEPIA,stroke:INK,w:7});
          circ(cc,540+sx*290,760+sy*230,10,{fill:CRIM,stroke:INK,w:5});
        }
        oval(cc,540,500,60,28,{fill:OCHRE,stroke:INK,w:7});
        if(t<wA){if(t>=wM)at(cc,540,760,.62,0,()=>cross(cc,{u:pop(t,wM,.35)}))}
        else if(t>=wP)at(cc,540,760,.62,0,()=>cross(cc,{u:pop(t,wP,.35)}));
      },
      cc=>curtain(cc,t)
    );
  },
  3:(c,t,beat,p,W)=>{
    const wD=W('drop');
    const g=c.createLinearGradient(0,-300,0,2300);
    g.addColorStop(0,'#2a0b0a');g.addColorStop(.5,'#641d19');g.addColorStop(1,'#38100f');
    c.fillStyle=g;c.fillRect(-300,-300,1700,2600);
    const px=lerp(-40,40,p),zoom=1+.1*p,cx=540,cy=800;
    layers(c,px,zoom,
      cc=>{
        dust(cc,t,20);cellGlow(cc,cx,cy,560,.1+.04*Math.sin(t*2));
        for(let i=0;i<4;i++)oval(cc,200+i*260,600+(i%2)*400,180,90,{fill:'rgba(163,48,43,.12)'});
      },
      cc=>{
        for(let i=0;i<6;i++){
          const a=-Math.PI/2+i*TAU/6+Math.sin(t*.35)*.05,x=cx+Math.cos(a)*300,y=cy+Math.sin(a)*300;
          const f=.72+.09*Math.sin(t*2.4+i*1.1);
          cellGlow(cc,x,y,200,f*.5);
          at(cc,x,y,.52+.015*Math.sin(t*2+i),0,()=>cell(cc,{fill:f,t}));
        }
        const u=ss(0,1,(t-wD)/.6);
        cellGlow(cc,cx,cy,270*(1+.25*u),.32+.28*u+.06*Math.sin(t*3));
        at(cc,cx,cy,.6+.28*u+.02*Math.sin(t*3),0,()=>cell(cc,{fill:.72+.28*u,t}));
      },
      cc=>{
        cc.fillStyle='#240c0b';
        for(const s of [-1,1]){
          const bx=s<0?-80:1160,ex=s<0?130:950;
          cc.beginPath();cc.moveTo(bx,180);cc.bezierCurveTo(ex+Math.sin(t*.9)*25,420,ex-30,760,ex+Math.sin(t*.9+1)*25,1000);
          cc.bezierCurveTo(ex-40,1220,ex+20,1340,ex,1440);cc.lineTo(bx,1440);cc.closePath();cc.fill();
        }
      }
    );
  },
  4:(c,t,beat,p,W)=>{
    const wL=W('let');bg(c,t,beat.id);
    const px=lerp(-40,40,p),zoom=1+.1*p;
    layers(c,px,zoom,
      cc=>{dust(cc,t,16)},
      cc=>{
        for(let i=0;i<5;i++){
          const x=150+i*195,y=480+Math.sin(t*1.5+i)*6,f=.7+.1*Math.sin(t*2.3+i*1.2);
          cellGlow(cc,x,y,150,f*.45);at(cc,x,y,.38+.012*Math.sin(t*2+i),0,()=>cell(cc,{fill:f,t}));
        }
        at(cc,540,1120,1,0,()=>vessel(cc,{t}));
        for(const s of [-1,1]){
          cc.beginPath();bankPath(cc,s);cc.fillStyle=SEPIA;cc.fill();
          cc.save();cc.clip();oval(cc,s<0?40:1040,1040,120,70,{fill:'rgba(63,107,105,.35)'});oval(cc,s<0?90:990,1260,110,60,{fill:'rgba(181,101,29,.3)'});cc.restore();
          cc.beginPath();bankPath(cc,s);cc.strokeStyle=INK;cc.lineWidth=9;cc.lineJoin='round';cc.stroke();
        }
        for(let k=0;k<8;k++){
          const t0=wL+k*.16;if(t<t0)continue;
          const sx=300+rnd(k+20)*480,sy=570+rnd(k+40)*70,ty=1070+(k%3)*35;
          const fall=clamp((t-t0)/.45,0,1),fy=lerp(sy,ty,ss(0,1,fall)),fx=sx+Math.max(0,t-t0-.45)*175;
          if(fx>1150)continue;
          cc.save();cc.globalAlpha=1-ss(1050,1150,fx);
          if(fall>=1){const rip=((t-t0-.45)%.9)/.9;oval(cc,sx,ty+8,20+50*rip,6+14*rip,{stroke:`rgba(241,227,194,${.5*(1-rip)})`,w:5})}
          goldDrop(cc,fx,fy+Math.sin(t*3+k)*8,.7);cc.restore();
        }
      },
      cc=>{
        cc.strokeStyle='#1f120b';cc.fillStyle='#1f120b';
        for(const s of [-1,1])for(let k=0;k<5;k++){
          const bx=s<0?20+k*26:1060-k*26,h=520+k*45+rnd(k+(s<0?0:9))*140,sw=Math.sin(t*1.6+k*1.3+s)*22;
          cc.lineWidth=13;cc.lineCap='round';cc.beginPath();cc.moveTo(bx,1400);cc.quadraticCurveTo(bx+sw*.4,1400-h*.5,bx+sw,1400-h);cc.stroke();
          if(k%2===0)oval(cc,bx+sw,1400-h+10,14,46,{fill:'#1f120b'},.1*Math.sin(t+k));
        }
        cc.fillRect(-60,1340,1200,60);
      }
    );
  },
  5:(c,t,beat,p,W)=>{
    const wB=W('burn'),wO=W('oxygen');bg(c,t,beat.id);
    const px=lerp(-40,40,p),zoom=1+.1*p,burn=ss(0,1,(t-wB)/.55);
    layers(c,px,zoom,
      cc=>{
        dust(cc,t,16);
        if(burn>0){
          const gg=cc.createRadialGradient(540,820,60,540,820,620);
          gg.addColorStop(0,`rgba(255,150,50,${.12+.18*burn})`);gg.addColorStop(1,'rgba(255,150,50,0)');
          cc.fillStyle=gg;cc.fillRect(-300,-300,1700,2600);
        }
      },
      cc=>{
        box(cc,540,400,190,230,24,{fill:'#8a7258',stroke:INK,w:9});
        box(cc,540,430,130,70,10,{fill:'#5a4432',stroke:INK,w:6});
        box(cc,540,850,780,740,60,{fill:'#8a7258',stroke:INK,w:9});
        for(let i=0;i<4;i++){
          const y=570+i*170;
          box(cc,205,y,130,140,18,{fill:i%2?'#9c8464':'#7d8a80',stroke:INK,w:7});
          box(cc,875,y,130,140,18,{fill:i%2?'#7d8a80':'#9c8464',stroke:INK,w:7});
        }
        for(let i=0;i<3;i++)box(cc,360+i*180,515,160,100,16,{fill:i%2?'#9c8464':'#7d8a80',stroke:INK,w:7});
        box(cc,540,840,620,560,70,{fill:'#2a1510',stroke:INK,w:9});
        cc.save();cc.beginPath();cc.roundRect(230,560,620,560,70);cc.clip();
        for(let k=0;k<7;k++){
          if(burn<=.01)break;
          cc.globalAlpha=.35+.65*burn;flame(cc,300+k*80,1120,(.9+.2*(k%2))*(.4+.6*burn),t,k);
        }
        cc.globalAlpha=1;
        if(burn>0){
          const og=cc.createRadialGradient(540,860,40,540,860,420);
          og.addColorStop(0,`rgba(255,150,50,${.35*burn})`);og.addColorStop(1,'rgba(255,150,50,0)');
          cc.fillStyle=og;cc.beginPath();cc.arc(540,860,420,0,TAU);cc.fill();
        }
        cc.restore();
        at(cc,540,820,.74,0,()=>muscle(cc,{burn,t}));
        if(t>=wO){
          for(let k=0;k<4;k++){
            const local=t-wO-k*.18;if(local<0)continue;
            const cyc=(local%1.7)/1.7,x=lerp(1150,560,ss(0,1,cyc)),y=430+k*150+Math.sin(t*2.2+k*1.5)*35,a=Math.sin(Math.PI*cyc);
            spiral(cc,x,y,58+10*k,2.2,t*2.4+k,9,`rgba(185,225,236,${(.2+.8*a).toFixed(3)})`);
          }
        }
      },
      cc=>{
        cc.fillStyle='#1f120b';
        cc.beginPath();cc.roundRect(-70,240,190,1200,44);cc.fill();
        cc.beginPath();cc.roundRect(960,240,190,1200,44);cc.fill();
        for(let k=0;k<3;k++){
          circ(cc,120+Math.sin(t*1.1+k)*24,260+k*40,60,{fill:'#1f120b'});
          circ(cc,960+Math.sin(t*1.1+k+1)*24,260+k*40,60,{fill:'#1f120b'});
        }
      }
    );
  }
};
