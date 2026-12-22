import {at,cam,text,circ,box,ink,lerp,ss,pop} from './lib2.js';
import {bg,fat,cell,water,co2,person,dude,banner} from './kit.js';

const FONT="'Comic Sans MS',Comic Sans MS,cursive";
const INK='#111', RED='#E53935', YEL='#FFD54F', BLU='#29B6F6';

function callout(c,s,x,y,color,rot=0,size=96){
  text(c,s,x,y,{size,weight:700,font:FONT,color,stroke:'#000',sw:22,rot});
}

function happyFace(c,t,i){
  const bl=Math.sin(t*2.2+i*1.7)>0.955;
  for(const s of [-1,1]){
    if(bl){c.beginPath();c.moveTo(s*34-14,-40);c.lineTo(s*34+14,-40);ink(c,{stroke:INK,w:6})}
    else{circ(c,s*34,-40,15,{fill:'#FFF',stroke:INK,w:5});circ(c,s*34+(s<0?4:0)+2*Math.sin(t*2+i),-38,6,{fill:INK})}
  }
  c.beginPath();c.moveTo(-36,10);c.quadraticCurveTo(0,48,36,10);ink(c,{stroke:INK,w:6});
}

function smugFace(c,t,i){
  const bl=Math.sin(t*2.2+i*1.9)>0.96;
  for(const s of [-1,1]){
    if(bl){c.beginPath();c.moveTo(s*34-15,-38);c.lineTo(s*34+15,-38);ink(c,{stroke:INK,w:6})}
    else{
      circ(c,s*34,-38,16,{fill:'#FFF',stroke:INK,w:5});
      circ(c,s*34,-36,7,{fill:INK});
      c.beginPath();c.moveTo(s*34-17,-47);c.lineTo(s*34+17,-47+(s<0?2:-2));ink(c,{stroke:INK,w:6});
    }
    c.beginPath();c.moveTo(s*47,-64);c.lineTo(s*19,-54);ink(c,{stroke:INK,w:7});
  }
  c.beginPath();c.moveTo(-30,14);c.quadraticCurveTo(0,30,32,8);ink(c,{stroke:INK,w:7});
  c.beginPath();c.moveTo(32,8);c.lineTo(43,15);ink(c,{stroke:INK,w:6});
}

function crossedLegs(c){
  const legs=[[[-46,-184],[42,-22]],[[46,-184],[-42,-22]]];
  c.save();c.lineCap='round';c.lineJoin='round';
  for(const [w,col] of [[32,INK],[20,'#3D4E70']]){
    c.strokeStyle=col;c.lineWidth=w;
    for(const l of legs){c.beginPath();c.moveTo(l[0][0],l[0][1]);c.lineTo(l[1][0],l[1][1]);c.stroke()}
  }
  c.restore();
}

function co2face(c,t,i){
  co2(c);
  for(const bx of [-85,0,85]){
    const bob=Math.sin(t*5+i)*2;
    for(const s of [-1,1]){
      circ(c,bx+s*14,-17,11,{fill:'#FFF',stroke:INK,w:4});
      circ(c,bx+s*14+bob,-16,4.5,{fill:INK});
    }
    c.beginPath();c.arc(bx,8,11,0.12*Math.PI,0.88*Math.PI);ink(c,{stroke:INK,w:4});
  }
}

export const shots = {
  6:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const tw=W("water"), tc=W("carbon");
    c.save();c.strokeStyle=INK;c.lineWidth=5;c.beginPath();
    c.moveTo(40,1148+4*Math.sin(t*2));c.lineTo(1040,1144+4*Math.sin(t*2+1));c.stroke();c.restore();
    [[300,0,0],[780,2,1]].forEach(([bx,ph,right])=>{
      const sx=5*Math.sin(t*31+bx*.03), sy=4*Math.sin(t*27+ph+1);
      const open=right?t>=tc:t>=tw;
      at(c,bx+sx,950+sy,1,0,()=>{
        box(c,0,0,380,380,22,{fill:open?'#8E6B3A':'#C8A66B',stroke:INK,w:5});
        if(!open){
          box(c,0,0,320,320,16,{fill:'#D9BC86',stroke:INK,w:4});
          text(c,'?',0,10,{size:190,weight:700,font:FONT,color:'#FFF',stroke:INK,sw:10});
        }else{
          c.save();c.rotate(-0.35);c.translate(0,-215);box(c,0,0,390,62,14,{fill:'#D9BC86',stroke:INK,w:5});c.restore();
          box(c,0,-170,320,52,14,{fill:'#6B4E28',stroke:INK,w:5});
        }
      });
    });
    if(t>=tw){
      at(c,300,620,1.8*pop(t,tw),0,()=>water(c));
      at(c,300,390,pop(t,tw+0.04),0,()=>callout(c,'WATER',0,0,BLU));
    }
    if(t>=tc){
      at(c,780,620,1.5*pop(t,tc),0,()=>co2(c));
      at(c,780,390,pop(t,tc+0.04),0,()=>callout(c,'CO2',0,0,YEL));
    }
    banner(c,"WHAT'S LEFT");
  },

  7:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const sw=W("sweat"), pe=W("pee"), br=W("breath");
    at(c,540,1390,1.25,0,()=>{
      dude(c,{face:'shock',t});
      if(t>=pe) crossedLegs(c);
      if(t>=sw){
        for(let i=0;i<5;i++){
          const u=((t-sw)*1.1+i*0.21)%1, side=i%2?1:-1;
          const x=side*(150+150*u)+12*Math.sin(t*7+i);
          const y=-660+60*u-100*Math.sin(Math.PI*u);
          at(c,x,y,0.26,side*0.5*Math.sin(t*5+i),()=>water(c));
        }
      }
      if(t>=br){
        [[28,-520,30],[72,-536,44],[126,-548,56],[186,-552,62],[246,-542,54],[296,-524,40]].forEach(([x,y,r],i)=>{
          circ(c,x+8*Math.sin(t*6+i),y+6*Math.sin(t*5+i*1.7),r*(1+0.06*Math.sin(t*7+i)),{fill:i%2?'#F3F6F7':'#E3E9EC',stroke:INK,w:4});
        });
      }
    });
    const cur=t>=br?['BREATH',br,RED]:t>=pe?['PEE',pe,YEL]:t>=sw?['SWEAT',sw,RED]:null;
    if(cur) at(c,540,330,pop(t,cur[1]),0,()=>callout(c,cur[0],0,0,cur[2]));
    banner(c,'WATER');
  },

  8:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const only=W("only"), wl=W("lungs");
    const zoom=1+0.15*ss(wl,wl+0.22,t);
    cam(c,540,960,zoom,()=>{
      at(c,540,900,1,0,()=>person(c,{lungs:1,breath:0.55+0.25*Math.sin(t*4),t}));
      if(t>=only){
        for(let i=0;i<8;i++){
          const ui=(t-only)*0.55-i*0.11;
          if(ui<0) continue;
          const u=ui%1; let x,y;
          if(u<0.42){x=540;y=lerp(890,575,u/0.42)}
          else if(u<0.6){const v=(u-0.42)/0.18;x=lerp(540,640,v);y=lerp(575,500,v)}
          else if(u<0.8){const v=(u-0.6)/0.2;x=lerp(640,800,v);y=lerp(500,410,v)}
          else{const v=(u-0.8)/0.2;x=lerp(800,1000,v);y=lerp(410,330,v)}
          at(c,x+4*Math.sin(t*6+i),y+4*Math.cos(t*5+i*1.3),0.5,0.1*Math.sin(t*5+i),()=>co2face(c,t,i));
        }
      }
    });
    if(t>=wl) at(c,235,520,.8*pop(t,wl),0,()=>callout(c,'LUNGS!',0,0,RED));
    banner(c,'THE EXIT');
  },

  9:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const tb=W("breathe"), tm=W("more");
    const puffs=[[390,840,95],[470,790,125],[570,745,150],[680,690,170],[790,620,175],[880,530,155],[930,420,125],[840,470,140],[740,530,140],[640,610,125],[530,680,115]];
    puffs.forEach(([x,y,r],i)=>{
      circ(c,x+6*Math.sin(t*1.7+i),y+5*Math.cos(t*1.3+i*0.7),r*(1+0.04*Math.sin(t*2.1+i)),{fill:i%2?'#C5CCD4':'#B4BCC6',stroke:INK,w:5});
    });
    const lumps=[[560,1345,0],[690,1345,-1],[820,1345,-1],[950,1345,1],[625,1235,2],[755,1235,7],[885,1235,3],[690,1125,4],[820,1125,5],[755,1015,6]];
    lumps.forEach(([x,y,rm],i)=>{
      if(rm>=0 && t>=lerp(tb,tm,(rm+1)/9)) return;
      at(c,x,y+4*Math.sin(t*4+i*1.2),0.5,0.04*Math.sin(t*3+i),()=>fat(c,{t:t+i*0.31}));
    });
    at(c,300,1390,1,0.09,()=>dude(c,{face:'happy',t}));
    if(t>=tm) at(c,690,600,pop(t,tm),-0.08,()=>callout(c,'8.4 KG',0,0,RED));
    banner(c,'THE SCORE');
  },

  10:(c,t,beat,p,W)=>{
    bg(c,t,beat.id);
    const ws=W("shrink"), ww=W("wait");
    const shifted=t>=ws, fill=shifted?0.15:1;
    const zoom=t>=ww?1.7:1+0.02*p;
    const cells=[[540,960,1.15],[870,960,1.1],[705,1246,1.1],[375,1246,1.1],[210,960,1.1],[375,674,1.1],[705,674,1.1]];
    cam(c,540,1060,zoom,()=>{
      cells.forEach(([x,y,s],i)=>{
        const xx=x+3*Math.sin(t*1.7+i*2.1), yy=y+4*Math.sin(t*2.2+i*1.4);
        at(c,xx,yy,s,0,()=>{
          cell(c,{fill,t});
          if(shifted) smugFace(c,t,i); else happyFace(c,t,i);
        });
      });
    });
    banner(c,"THEY'RE STILL HERE");
  },

  11:(c,t,beat,p,W)=>{
    bg(c,t,1);
    const tt=Math.max(0,beat.end-t), dur=beat.end-beat.start;
    at(c,300,1390,1,0,()=>dude(c,{face:'smug',t:tt}));
    let n=0;
    for(let r=0;r<5;r++){
      for(let col=0;col<2;col++){
        const i=n++;
        const appearP=0.03+0.58*(i/9), atT=beat.start+appearP*dur;
        if(t<atT) continue;
        const sc=pop(t,atT);
        const x=760+(col?100:-100), y=1310-r*162;
        const wobY=4*Math.sin(tt*5+i*1.3);
        const rot=(col?1:-1)*0.05*Math.sin(tt*4+i*0.9);
        at(c,x,y+wobY,sc,rot,()=>fat(c,{t:tt+i*0.37}));
      }
    }
    callout(c,'10 KG',760,560,RED,-0.16,100);
    banner(c,'10 KG OF FAT');
  }
};
