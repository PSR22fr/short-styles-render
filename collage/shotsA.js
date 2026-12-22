import {at,circ,text,cam,clamp,lerp,ss,pop,rnd,TAU} from './lib2.js';
import {fat,cell,muscle,toilet,cross,vessel,headline,strip} from './kit.js';

const PAPER='#EFE8DA', EDGE='#FBF8F0', INK='#1d1d1b', RED='#C4452F', TEAL='#2E7F7C', SLATE='#28323C', YEL='#F5D800', BLUE='#2F7FB8';

function paper(c){
  c.save();c.fillStyle=PAPER;c.fillRect(-300,-300,1700,2600);
  const cols=[70,330,590,850,1110];
  c.save();c.strokeStyle='rgba(40,50,60,.06)';c.lineWidth=2;
  cols.forEach(x=>{c.beginPath();c.moveTo(x,40);c.lineTo(x,1880);c.stroke()});
  c.strokeStyle='rgba(40,50,60,.045)';
  for(let i=0;i<cols.length-1;i++){
    const x0=cols[i]+24,x1=cols[i+1]-24;
    for(let y=100;y<1850;y+=54){
      const len=(x1-x0)*(0.55+0.35*Math.sin((y+i*97)*0.017));
      c.beginPath();c.moveTo(x0,y);c.lineTo(x0+Math.max(30,len),y);c.stroke();
    }
  }
  c.restore();c.restore();
}
function dotGrid(c,color,b){
  const [x0,y0,x1,y1]=b;
  c.fillStyle=color;c.beginPath();
  for(let y=y0;y<=y1;y+=14)for(let x=x0;x<=x1;x+=14){c.moveTo(x+3.2,y);c.arc(x,y,3.2,0,TAU)}
  c.fill();
}
function cutPaper(c,build,fill,o={}){
  const edge=o.edge??14, dots=o.dots!==false;
  c.save();
  if(o.shadow!==false){c.shadowColor='rgba(0,0,0,.28)';c.shadowBlur=16;c.shadowOffsetX=7;c.shadowOffsetY=10}
  build(c);c.fillStyle=EDGE;c.fill();
  if(edge>0){c.strokeStyle=EDGE;c.lineWidth=edge*2;c.lineJoin='round';c.lineCap='round';c.stroke()}
  c.restore();
  c.save();build(c);c.fillStyle=fill;c.fill();
  if(dots){c.save();build(c);c.clip();c.beginPath();c.rect(-2000,0,4000,2400);c.clip();
    dotGrid(c,o.dotColor||'rgba(0,0,0,.13)',o.dotBox||[-700,7,700,760]);c.restore()}
  c.restore();
}
function shape(c,x,y,r,color,o={}){
  at(c,x,y,1,0,()=>cutPaper(c,c=>{c.beginPath();c.arc(0,0,r,0,TAU)},color,o));
}
function rectShape(c,x,y,w,h,color,rot=0,rad=40,o={}){
  at(c,x,y,1,rot,()=>cutPaper(c,c=>{c.beginPath();c.roundRect(-w/2,-h/2,w,h,rad)},color,o));
}
function fatBlob(c){
  c.beginPath();c.moveTo(-98,8);c.bezierCurveTo(-108,-22,-84,-52,-46,-48);c.bezierCurveTo(-22,-70,28,-72,52,-52);c.bezierCurveTo(84,-58,104,-34,96,-8);c.bezierCurveTo(110,18,96,48,60,50);c.bezierCurveTo(38,64,-10,64,-34,54);c.bezierCurveTo(-72,60,-102,40,-98,8);c.closePath();
}
function flamePath(c){
  c.beginPath();c.moveTo(0,-150);c.bezierCurveTo(62,-84,98,-26,92,24);c.bezierCurveTo(86,92,42,134,0,134);c.bezierCurveTo(-42,134,-86,92,-92,24);c.bezierCurveTo(-98,-26,-62,-84,0,-150);c.closePath();
}
function drawFlame(c){
  cutPaper(c,flamePath,RED,{dots:false,edge:12});
  at(c,0,26,0.64,0,()=>cutPaper(c,flamePath,'#F08A2E',{dots:false,edge:9,shadow:false}));
  at(c,0,52,0.34,0,()=>cutPaper(c,flamePath,YEL,{dots:false,edge:7,shadow:false}));
}
function dropShape(c){
  cutPaper(c,c=>{c.beginPath();c.moveTo(0,-44);c.bezierCurveTo(16,-24,40,-2,40,20);c.bezierCurveTo(40,42,23,56,0,56);c.bezierCurveTo(-23,56,-40,42,-40,20);c.bezierCurveTo(-40,-2,-16,-24,0,-44);c.closePath()},YEL,{dotColor:'rgba(130,100,0,.22)',edge:11});
  c.save();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.moveTo(-18,18);c.quadraticCurveTo(-22,34,-4,42);c.stroke();c.restore();
}
function oxygen(c){
  cutPaper(c,c=>{c.beginPath();c.arc(0,0,58,0,TAU)},BLUE,{dotColor:'rgba(10,50,90,.2)'});
  text(c,'O2',0,2,{font:'Arial',size:46,weight:700,color:EDGE});
}
const CELL_FILLS=[1,.82,.92,.72,.86,.78,.9];
function cellPts(){
  const pts=[[0,0]];
  for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3;pts.push([Math.cos(a)*220,Math.sin(a)*220])}
  return pts;
}

export const shots={};

shots[1]=(c,t,beat,p,W)=>{
  paper(c);
  const zoom=1+0.03*ss(0,1,p);
  cam(c,540,960,zoom,()=>{
    shape(c,540,860,430,TEAL,{dotColor:'rgba(0,0,0,.16)'});
    const cols=[-105,105], rows=[-224,-112,0,112,224];
    const dirs=[[-1,-.25],[1,.2],[-.5,-1],[.6,1],[1,-.1],[-1,.3],[.2,-1],[-.7,1],[1,.4],[-.2,1]];
    const wWhere=W('Where');
    for(let i=0;i<10;i++){
      const cl=i%2,r=(i/2)|0,bx=540+cols[cl],by=880+rows[r];
      at(c,bx,by,1,0,()=>cutPaper(c,fatBlob,EDGE,{dots:false,edge:0}));
      at(c,bx,by,1,0,()=>{fatBlob(c);c.strokeStyle='rgba(40,50,60,.16)';c.lineWidth=4;c.setLineDash([12,12]);c.stroke()});
      const st=wWhere+i*0.045,u=clamp((t-st)/0.42,0,1),e=ss(0,1,u);
      const [dx,dy]=dirs[i],off=1500*e;
      if(e<1) at(c,bx+dx*off,by+dy*off,1-e*0.1,(dx-0.3*dy)*e*0.5,()=>fat(c,{t}));
    }
    at(c,540,330,1,0,()=>headline(c,'10 KG OF FAT',{u:1,size:110}));
  });
};

shots[2]=(c,t,beat,p,W)=>{
  paper(c);
  const zoom=1+0.03*ss(0,1,p);
  cam(c,540,960,zoom,()=>{
    rectShape(c,540,880,780,860,TEAL,-0.04,42,{dotColor:'rgba(10,50,50,.2)'});
    const wM=W('muscle'),wA=W('And'),wP=W('poop');
    const mPop=pop(t,beat.start,0.3),mDrop=(1-ss(beat.start,beat.start+0.28,t))*90;
    at(c,540,560+mDrop,0.94*mPop,0,()=>muscle(c,{t}));
    at(c,540,560,0.75,0,()=>cross(c,{u:ss(wM,wM+0.24,t)}));
    at(c,540,300,pop(t,beat.start,0.3),0,()=>strip(c,'Turns into muscle?'));
    const tPop=pop(t,wA,0.34),tDrop=(1-ss(wA,wA+0.3,t))*150;
    at(c,540,1050+tDrop,0.88*tPop,0,()=>toilet(c));
    at(c,540,1050,0.62,0,()=>cross(c,{u:ss(wP,wP+0.24,t)}));
    at(c,540,1330,pop(t,wA+0.08,0.3),0,()=>strip(c,'You poop it out?'));
  });
};

shots[3]=(c,t,beat,p,W)=>{
  paper(c);
  const zoom=1+0.03*ss(0,1,p);
  cam(c,540,960,zoom,()=>{
    shape(c,540,860,420,SLATE,{dotColor:'rgba(0,0,0,.22)'});
    cellPts().forEach(([dx,dy],i)=>{
      const st=beat.start+i*0.11,s=pop(t,st,0.26);
      at(c,540+dx*1.12,840+dy*1.12,s*.84,0,()=>cell(c,{fill:CELL_FILLS[i],t}));
    });
    const wD=W('drop');
    at(c,540,330,pop(t,wD,0.3),0,()=>strip(c,'a drop of oil'));
    const u=ss(wD,wD+0.22,t);
    if(u>0){
      const y2=lerp(384,718,u);
      c.save();c.strokeStyle=INK;c.lineWidth=4;c.lineCap='round';
      c.beginPath();c.moveTo(540,384);c.lineTo(540,y2);c.stroke();
      if(u>=1)circ(c,540,718,7,{fill:INK});
      c.restore();
    }
  });
};

shots[4]=(c,t,beat,p,W)=>{
  paper(c);
  const zoom=1+0.03*ss(0,1,p);
  cam(c,540,960,zoom,()=>{
    at(c,540,1080,1,0,()=>cutPaper(c,c=>{
      const N=9,pts=[];
      for(let i=0;i<=N;i++)pts.push([-620+1240*i/N,-175+((rnd(i+3)-.5)*26)]);
      for(let i=1;i<4;i++)pts.push([620+((rnd(i+17)-.5)*40),-175+350*i/4]);
      for(let i=N;i>=0;i--)pts.push([-620+1240*i/N,175+((rnd(i+31)-.5)*26)]);
      for(let i=1;i<4;i++)pts.push([-620+((rnd(i+47)-.5)*40),175-350*i/4]);
      c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();
    },RED,{dotColor:'rgba(90,20,10,.16)'}));
    at(c,540,1080,0.9,0,()=>vessel(c,{t}));
    at(c,540,480,0.6,0,()=>{
      cellPts().forEach(([dx,dy],i)=>at(c,dx,dy,1,0,()=>cell(c,{fill:CELL_FILLS[i],t})));
    });
    const wLet=W('let');
    const ds=[];
    for(let i=0;i<6;i++)ds.push({sx:390+i*62,sy:690+(i%2)*24,ex:430+i*44,ey:1050+((i%3)-1)*14,ty:1080+(i-2.5)*18});
    ds.forEach((d,i)=>{
      if(t<wLet)return;
      c.save();c.strokeStyle='rgba(40,50,60,.3)';c.lineWidth=4;c.setLineDash([14,14]);
      c.beginPath();c.moveTo(d.sx,d.sy);c.quadraticCurveTo(d.sx-15,880,d.ex,d.ey);c.quadraticCurveTo(d.ex+300,d.ey,1250,d.ty);c.stroke();c.restore();
      const t0=wLet+i*0.13,uu=clamp((t-t0)/2.1,0,1);
      if(t>t0&&uu<1){
        let x,y;
        if(uu<0.45){
          const v=uu/0.45,a=lerp(d.sx,d.sx-15,v),b=lerp(d.sy,880,v),e=lerp(d.sx-15,d.ex,v),f=lerp(880,d.ey,v);
          x=lerp(a,e,v);y=lerp(b,f,v);
        }else{
          const v=(uu-0.45)/0.55,a=lerp(d.ex,d.ex+300,v),b=d.ey,e=lerp(d.ex+300,1250,v),f=lerp(d.ey,d.ty,v);
          x=lerp(a,e,v);y=lerp(b,f,v);
        }
        if(x<1120) at(c,x,y,0.78*pop(t,t0,0.22),0.16*Math.sin(t*9+i),()=>dropShape(c));
      }
    });
    const wB=W('blood');
    at(c,220,1330,pop(t,wB,0.3),0,()=>strip(c,'blood'));
  });
};

shots[5]=(c,t,beat,p,W)=>{
  paper(c);
  const zoom=1+0.03*ss(0,1,p);
  cam(c,540,960,zoom,()=>{
    rectShape(c,540,880,800,940,TEAL,0.025,44,{dotColor:'rgba(0,0,0,.16)'});
    const wBurn=W('burn'),wOxy=W('oxygen');
    const step=Math.floor(t*8);
    const fl=[[270,1040,.72],[430,1210,.78],[640,1220,.76],[830,1030,.72],[195,790,.62],[885,800,.62]];
    fl.forEach(([x,y,base],i)=>{
      const s0=pop(t,wBurn+i*0.05,0.24)*base*(0.9+0.22*rnd(step*17+i*101));
      const dx=(rnd(step*29+i*7)-.5)*18,dy=(rnd(step*53+i*3)-.5)*22;
      at(c,x+dx,y+dy,s0,(rnd(step*7+i)-.5)*0.18,()=>drawFlame(c));
    });
    const burn=0.75*ss(wBurn,wBurn+0.4,t);
    const mPop=pop(t,beat.start,0.34),mDrop=(1-ss(beat.start,beat.start+0.3,t))*120;
    at(c,540,820+mDrop,1.15*mPop,0,()=>muscle(c,{t,burn}));
    at(c,540,330,1,0,()=>headline(c,'FUEL + OXYGEN',{u:ss(wOxy,wOxy+0.36,t),size:96}));
    const tg=[[900,470],[925,800],[865,1060]];
    tg.forEach(([tx,ty],i)=>{
      const t0=wOxy+i*0.1;
      if(t<=t0)return;
      const k=pop(t,t0,0.34),x=lerp(1230,tx,k);
      at(c,x,ty,0.95,-0.1+i*0.12,()=>oxygen(c));
    });
  });
};
