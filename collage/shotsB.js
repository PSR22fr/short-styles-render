import {at,circ,text,cam,clamp,lerp,ss,pop,TAU} from './lib2.js';
import {fat,cell,person,water,co2,headline,strip,source} from './kit.js';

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
function dropShape(c){
  cutPaper(c,c=>{c.beginPath();c.moveTo(0,-44);c.bezierCurveTo(16,-24,40,-2,40,20);c.bezierCurveTo(40,42,23,56,0,56);c.bezierCurveTo(-23,56,-40,42,-40,20);c.bezierCurveTo(-40,-2,-16,-24,0,-44);c.closePath()},BLUE,{dotColor:'rgba(10,50,90,.2)',edge:11});
  c.save();c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.moveTo(-18,18);c.quadraticCurveTo(-22,34,-4,42);c.stroke();c.restore();
}
const CELL_FILLS=[1,.82,.92,.72,.86,.78,.9];
function cellPts(){
  const pts=[[0,0]];
  for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3;pts.push([Math.cos(a)*220,Math.sin(a)*220])}
  return pts;
}

export const shots={};

shots[6]=(c,t,beat,p,W)=>{
  paper(c);
  const zoom=1+0.03*ss(0,1,p);
  cam(c,540,960,zoom,()=>{
    rectShape(c,282,890,500,940,TEAL,-0.015,36,{dotColor:'rgba(0,0,0,.16)'});
    rectShape(c,798,890,500,940,SLATE,0.015,36,{dotColor:'rgba(0,0,0,.22)'});
    const wT=W('two'),wW=W('water'),wC=W('carbon');
    at(c,540,300,1,0,()=>headline(c,'TWO THINGS LEFT',{u:ss(wT,wT+0.34,t),size:88}));
    const ws=pop(t,wW,0.34),cs=pop(t,wC,0.34);
    at(c,282,810,1.9*ws,0.03*Math.sin(t*2.4),()=>water(c));
    at(c,798,810,1.5*cs,-0.03*Math.sin(t*2.2),()=>co2(c));
    at(c,282,1170,0.86*pop(t,wW+0.10,0.3),0,()=>strip(c,'WATER'));
    at(c,798,1170,0.68*pop(t,wC+0.10,0.3),0,()=>strip(c,'CARBON DIOXIDE'));
  });
};

shots[7]=(c,t,beat,p,W)=>{
  paper(c);
  const zoom=1+0.03*ss(0,1,p);
  cam(c,540,960,zoom,()=>{
    shape(c,540,840,420,RED,{dotColor:'rgba(90,20,10,.16)'});
    const ps=pop(t,beat.start,0.34),py=(1-ss(beat.start,beat.start+0.28,t))*110;
    at(c,540,820+py,0.72*ps,0,()=>person(c,{t}));
    const wS=W('sweat'),wP=W('pee'),wB=W('breath');
    const drops=[[650,430,wS,1.15],[632,1110,wP,1.25],[432,610,wB,1.1]];
    drops.forEach(([x,y,t0,s],i)=>{
      const k=pop(t,t0,0.3);
      at(c,x,y+6*Math.sin(t*3+i)*k,s*k,0.08*Math.sin(t*2.5+i),()=>dropShape(c));
    });
    at(c,878,500,0.82*pop(t,wS+0.08,0.3),0,()=>strip(c,'sweat'));
    at(c,202,1160,0.82*pop(t,wP+0.08,0.3),0,()=>strip(c,'pee'));
    at(c,870,690,0.82*pop(t,wB+0.08,0.3),0,()=>strip(c,'breath'));
  });
};

shots[8]=(c,t,beat,p,W)=>{
  paper(c);
  const zoom=1+0.3*ss(0,0.95,p);
  const wOnly=W('only'),wExit=W('exit');
  cam(c,540,860,zoom,()=>{
    at(c,540,860,0.86,0,()=>person(c,{lungs:1,t}));
    const P0=[540,820],PM=[540,576],PE=[900,430];
    const pos=v=>v<0.4?[lerp(P0[0],PM[0],v/0.4),lerp(P0[1],PM[1],v/0.4)]:[lerp(PM[0],PE[0],(v-0.4)/0.6),lerp(PM[1],PE[1],(v-0.4)/0.6)];
    c.save();c.strokeStyle='rgba(40,50,60,.45)';c.lineWidth=5;c.setLineDash([14,14]);c.lineCap='round';
    c.beginPath();c.moveTo(P0[0],P0[1]);c.lineTo(PM[0],PM[1]);c.lineTo(PE[0],PE[1]);c.stroke();c.restore();
    if(t>=wOnly){
      for(let i=0;i<4;i++){
        const tt=t-wOnly-i*0.24;
        if(tt<0)continue;
        const v=(tt%1.5)/1.5,[x,y]=pos(v);
        at(c,x,y,0.42*pop(t,wOnly+i*0.24,0.24),0.12*Math.sin(t*5+i),()=>co2(c));
      }
    }
  });
  at(c,540,300,1,0,()=>headline(c,'ONE BIG EXIT',{u:ss(wExit,wExit+0.34,t),size:96}));
};

shots[9]=(c,t,beat,p,W)=>{
  paper(c);
  const zoom=1+0.03*ss(0,1,p);
  cam(c,540,960,zoom,()=>{
    at(c,540,300,1,0,()=>headline(c,'WHERE 10 KG GOES',{u:1,size:86}));
    const wB=W('breathe'),wM=W('more');
    const u=ss(wB,wB+0.75,t),h=900*u;
    if(h>2){
      const bh=0.16*h,sh=0.84*h,bot=1330;
      at(c,330,bot-bh-sh/2,1,0,()=>cutPaper(c,c=>{c.beginPath();c.roundRect(-150,-sh/2,300,sh,Math.min(18,sh/4))},SLATE,{dotColor:'rgba(0,0,0,.22)',dotBox:[-160,0,160,400]}));
      at(c,330,bot-bh/2,1,0,()=>cutPaper(c,c=>{c.beginPath();c.roundRect(-150,-bh/2,300,bh,Math.min(18,bh/4))},BLUE,{dotColor:'rgba(10,50,90,.2)',dotBox:[-160,-80,160,80]}));
    }
    const nm=pop(t,wM,0.34),nu=(1-ss(wM,wM+0.28,t))*40;
    if(nm>0){
      at(c,760,700+nu,1,0,()=>{
        text(c,'8.4 kg',0,0,{font:'Arial',size:130,weight:700,color:INK});
        text(c,'breathed out',0,86,{font:'Arial',size:44,weight:700,color:'#6b665c'});
      });
      at(c,760,1140+nu,0.95,0,()=>{
        text(c,'1.6 kg',0,0,{font:'Arial',size:80,weight:700,color:INK});
        text(c,'water',0,62,{font:'Arial',size:44,weight:700,color:'#6b665c'});
      });
    }
    if(t<W('breathe')+.5){c.save();c.setLineDash([22,16]);c.strokeStyle='#8d8676';c.lineWidth=7;c.beginPath();c.roundRect(180,430,300,900,20);c.stroke();c.restore();at(c,330,880,1,0,()=>text(c,'10 kg',0,0,{font:'Arial',size:92,weight:700,color:'#6b665c'}));}
    at(c,540,1395,1,0,()=>source(c,'Source: Meerman & Brown, BMJ, 2014'));
  });
};

shots[10]=(c,t,beat,p,W)=>{
  paper(c);
  const zoom=1+0.03*ss(0,1,p);
  cam(c,540,960,zoom,()=>{
    shape(c,540,860,410,TEAL,{dotColor:'rgba(0,0,0,.16)'});
    const wV=W('vanish'),wS=W('shrink'),wW=W('wait');
    const f=lerp(1,0.15,ss(wS,wS+0.55,t));
    const sw=ss(wW,wW+0.3,t);
    at(c,540,330,pop(t,wV,0.3),0,()=>strip(c,'same number of cells'));
    cellPts().forEach(([dx,dy],i)=>{
      const a=0.09*Math.sin((t-wW)*TAU*0.55+i)*sw;
      const ox=14*Math.sin((t-wW)*TAU*0.4+i*1.7)*sw, oy=10*Math.sin((t-wW)*TAU*0.5+i)*sw;
      at(c,540+dx*0.95+ox,830+dy*0.95+oy,0.66,a,()=>cell(c,{fill:f,t}));
    });
  });
};

shots[11]=(c,t,beat,p,W)=>{
  paper(c);
  const zoom=1+0.025*Math.sin(Math.PI*p);
  const d=beat.end-beat.start;
  cam(c,540,960,zoom,()=>{
    shape(c,540,860,430,TEAL,{dotColor:'rgba(0,0,0,.16)'});
    const cols=[-105,105], rows=[-224,-112,0,112,224];
    for(let i=0;i<10;i++){
      const cl=i%2,r=(i/2)|0,bx=540+cols[cl],by=880+rows[r];
      at(c,bx,by,1,0,()=>cutPaper(c,c=>{
        c.beginPath();c.moveTo(-98,8);c.bezierCurveTo(-108,-22,-84,-52,-46,-48);c.bezierCurveTo(-22,-70,28,-72,52,-52);c.bezierCurveTo(84,-58,104,-34,96,-8);c.bezierCurveTo(110,18,96,48,60,50);c.bezierCurveTo(38,64,-10,64,-34,54);c.bezierCurveTo(-72,60,-102,40,-98,8);c.closePath()},EDGE,{dots:false,edge:0}));
      at(c,bx,by,1,0,()=>{
        c.beginPath();c.moveTo(-98,8);c.bezierCurveTo(-108,-22,-84,-52,-46,-48);c.bezierCurveTo(-22,-70,28,-72,52,-52);c.bezierCurveTo(84,-58,104,-34,96,-8);c.bezierCurveTo(110,18,96,48,60,50);c.bezierCurveTo(38,64,-10,64,-34,54);c.bezierCurveTo(-72,60,-102,40,-98,8);c.closePath();
        c.strokeStyle='rgba(40,50,60,.16)';c.lineWidth=4;c.setLineDash([12,12]);c.stroke();
      });
      const st=beat.start+(i/10)*0.62*d;
      const s=pop(t,st,0.24)*(t>st?1:0);
      if(s>0) at(c,bx,by,s,0,()=>fat(c,{t}));
    }
    at(c,540,330,1,0,()=>headline(c,'10 KG OF FAT',{u:1,size:110}));
  });
};
