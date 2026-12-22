import {mat,box,soft,ball,cyl,card,words,group,show,clamp,lerp,ss,pop,TAU} from './lib3.js';
import {buildGuy,buildFatCube,buildTown,buildSign,buildLungGate} from './kit.js';

const faceDraw=(x,W,H)=>{
  const ink='#201a26'; x.fillStyle=ink; x.strokeStyle=ink; x.lineWidth=W*.06; x.lineCap='round';
  for(const u of [.32,.68]){x.beginPath();x.ellipse(W*u,H*.4,W*.072,H*.095,0,0,TAU);x.fill();}
  x.beginPath();x.moveTo(W*.32,H*.65);x.quadraticCurveTo(W*.5,H*.9,W*.68,H*.65);x.stroke();
};

function cubeChar(color,hat){
  const g=group(), m=mat(color,{rough:.6}), dark=mat(0x2b3040,{rough:.6});
  g.add(box(.34,.2,.44,dark,-.3,.1,.05),box(.34,.2,.44,dark,.3,.1,.05));
  g.add(soft(1.25,1.25,1.15,.16,m,0,.8,0));
  g.add(card(.95,.85,faceDraw,{x:0,y:.88,z:.586}));
  if(hat==='drop'){
    const wm=mat(0x4fc3ff,{rough:.25,glow:0x4fc3ff,glowI:.25});
    g.add(ball(.3,wm,0,1.52,0),cyl(.02,.31,.72,wm,0,2.02,0));
  }else{
    const cm=mat(0xffffff,{rough:.95,glow:0xffffff,glowI:.18});
    g.add(ball(.28,cm,0,1.6,0),ball(.21,cm,-.27,1.53,.02),ball(.21,cm,.27,1.53,-.02));
  }
  return g;
}

function co2Cube(){
  const g=group();
  g.add(soft(1,1,1,.2,mat(0x454b55,{rough:.6}),0,0,0));
  g.add(card(.8,.72,faceDraw,{x:0,y:.06,z:.515}));
  return g;
}

export function build(){
  const root=group();

  const town=buildTown(); root.add(town);

  const guy=buildGuy({shirt:0x2b6be0}); const gRoot=guy.root; gRoot.position.set(-1.3,0,0); root.add(gRoot);

  const stack=group(); const cubes10=[];
  for(let i=0;i<10;i++){const c=buildFatCube(); cubes10.push(c); stack.add(c.root);} root.add(stack);
  const bodyMats=cubes10.map(c=>{
    let m=null;
    c.root.traverse(o=>{if(!m&&o.isMesh&&o.material&&o.material.color&&o.material.color.getHex()===0xffd43b)m=o.material;});
    return m||c.root.children[0].children[2].material;
  });
  const setCol=(i,col)=>bodyMats[i].color.setHex(col);

  const gx=-20, gz=-4.3;
  const glassG=group();
  glassG.add(box(5,5,5,mat(0x9fe0ff,{opacity:.25,rough:.1,glow:0x9fe0ff,glowI:.35}),gx,2.5,gz));
  glassG.add(box(5.3,.22,5.3,mat(0xffffff,{rough:.5}),gx,.11,gz));
  root.add(glassG);

  const cellCubes=group(); const cubes7=[]; const offs=[[-1.2,0,1.4],[0,0,1.4],[1.2,0,1.4],[-1.2,1.15,1.4],[1.2,1.15,1.4],[0,1.15,.15],[-.8,0,-.5]];
  for(let i=0;i<7;i++){const c=buildFatCube(); cubes7.push(c); cellCubes.add(c.root);} root.add(cellCubes);

  const podG=group();
  const podWhite=mat(0xf4f8fb,{rough:.5});
  podG.add(soft(1.6,1.6,1.6,.14,podWhite,-1.7,.8,0),soft(1.6,1.6,1.6,.14,podWhite,1.7,.8,0));
  const qL=words('?',.86,.86,{bg:'#ffc928',color:'#1b1f2a',r:18}); qL.position.set(-1.7,1.05,.815); podG.add(qL);
  const qR=words('?',.86,.86,{bg:'#ffc928',color:'#1b1f2a',r:18}); qR.position.set(1.7,1.05,.815); podG.add(qR);
  const nL=words('WATER',1.35,.5,{bg:'#2b6be0',color:'#fff',r:12}); nL.position.set(-1.7,1.05,.815); nL.visible=false; podG.add(nL);
  const nR=words('CO2',1.1,.62,{bg:'#3b404a',color:'#fff',r:12}); nR.position.set(1.7,1.05,.815); nR.visible=false; podG.add(nR);
  const leftChar=cubeChar(0x3d8bff,'drop'); leftChar.position.set(-1.7,1.6,0); leftChar.visible=false; podG.add(leftChar);
  const rightChar=cubeChar(0x484e5a,'cloud'); rightChar.position.set(1.7,1.6,0); rightChar.visible=false; podG.add(rightChar);
  root.add(podG);

  const sweatG=group(), breathG=group();
  const sweatCs=[], breathCs=[];
  const dropM=mat(0x4fc3ff,{rough:.3,glow:0x4fc3ff,glowI:.25});
  for(let i=0;i<8;i++){
    const a=box(.24,.24,.24,dropM); sweatG.add(a); sweatCs.push(a);
    const b=box(.22,.22,.22,dropM); breathG.add(b); breathCs.push(b);
  }
  root.add(sweatG,breathG);

  const toiletSign=buildSign('TOILET',0x4d96ff); toiletSign.position.set(1.05,0,-1.5); root.add(toiletSign);

  const gateG=buildLungGate(); gateG.position.set(0,0,-3); root.add(gateG);
  const crowdG=group(); const co2s=[];
  for(let i=0;i<12;i++){const c=co2Cube(); crowdG.add(c); co2s.push(c);} root.add(crowdG);

  const land=(g,t0,t,x)=>{
    const start=t0-.45;
    if(t<start){g.visible=false;return;}
    g.visible=true;
    const u=clamp((t-start)/.45,0,1), dt=Math.max(0,t-t0);
    const fall=(1-u)*(1-u)*5, hop=.22*Math.abs(Math.sin(dt*13))*Math.exp(-dt*5.5);
    g.position.set(x,1.6+fall+hop,0);
    g.rotation.set(0,(1-u)*(1-u)*2.2,.08*Math.sin(dt*9)*Math.exp(-dt*3));
  };

  const shots={
    6:(t,beat,p,W)=>{
      show(root,town,podG);
      const wW=W('water'), wC=W('carbon');
      land(leftChar,wW,t,-1.7); land(rightChar,wC,t,1.7);
      const lOn=t>=wW, rOn=t>=wC;
      qL.visible=!lOn; qR.visible=!rOn;
      nL.visible=lOn; nR.visible=rOn;
      if(lOn)nL.scale.setScalar(Math.max(1e-4,pop(t,wW)));
      if(rOn)nR.scale.setScalar(Math.max(1e-4,pop(t,wC)));
      return {cam:{cx:0,cy:lerp(2.3,2.26,ss(0,1,p)),width:lerp(6.6,5.8,ss(0,1,p)),yaw:0,pitch:0},labels:[]};
    },
    7:(t,beat,p,W)=>{
      show(root,town,gRoot,sweatG,breathG,toiletSign);
      const wS=W('sweat'), wP=W('pee'), wB=W('breath');
      gRoot.position.set(0,0,0);
      const stopped=t>=wP;
      guy.set({walk:stopped?0:t*12,face:stopped?'shock':'happy'});
      toiletSign.visible=stopped;
      toiletSign.scale.setScalar(Math.max(1e-4,pop(t,wP,.32)));
      sweatCs.forEach((c,i)=>{
        const st=wS+i*.07, u=clamp((t-st)/.85,0,1);
        c.visible=t>=st&&u<1;
        if(!c.visible)return;
        const sx=(i%4-1.5)*.28, sy=4.75+(i%2)*.2+(Math.floor(i/4))*.15;
        c.position.set(sx*(1+3.2*u)+(i%2?.1:-.1)*u,sy+1.9*u-1.1*u*u,.2+.3*u);
        c.rotation.set(u*3+i,u*2.5+i*.6,0); c.scale.setScalar(.95);
      });
      breathCs.forEach((c,i)=>{
        const st=wB+i*.075, u=clamp((t-st)/.8,0,1);
        c.visible=t>=st&&u<1;
        if(!c.visible)return;
        c.position.set((i%4-1.5)*.1+(i-3.5)*.11*u,4.15+.12*Math.sin(i)+.9*u+.25*Math.sin(Math.PI*u),.68+2.4*u);
        c.rotation.set(u*4+i,u*3,0); c.scale.setScalar(.9);
      });
      return {cam:{cx:0,cy:lerp(3,2.96,ss(0,1,p)),width:lerp(5.6,5.5,ss(0,1,p)),yaw:0,pitch:0},labels:[]};
    },
    8:(t,beat,p,W)=>{
      show(root,town,gateG,crowdG);
      const wOn=W('only'), wL=W('lungs');
      co2s.forEach((c,i)=>{
        const side=i%2?1:-1, pair=Math.floor(i/2), tx=(i%6-2.5)*.15;
        const st=wOn+i*.085, dur=1.25;
        const u1=clamp((t-st)/dur,0,1), e=ss(0,1,u1);
        const z0=.4+(pair%3)*.55;
        let x=side*10.5*(1-e)+tx*e;
        let z=lerp(z0,-1.7,ss(.12,1,e));
        let y=.56+.12*Math.abs(Math.sin(t*15+i))*(1-ss(.75,1,e));
        let sc=1, rotY=0, rz=.12*Math.sin(t*13+i*1.7);
        const u2=clamp((t-(st+dur))/.95,0,1);
        c.visible=t>=st&&u2<1;
        if(!c.visible){c.scale.setScalar(1e-4);return;}
        if(u2>0){
          const e2=ss(0,1,u2);
          x=tx*(1-e2); z=lerp(-1.7,-3,e2);
          y=.56+11.5*u2*u2; sc=Math.max(1e-4,1-.9*ss(.7,1,u2));
          rotY=u2*7; rz+=u2*4;
        }
        c.position.set(x,y,z); c.rotation.set(0,rotY,rz); c.scale.setScalar(sc);
      });
      const push=Math.sin(Math.PI*clamp((t-wL)/Math.max(.2,beat.end-wL),0,1));
      return {cam:{cx:lerp(0,.05,ss(0,1,p)),cy:lerp(4,3.94,ss(0,1,p)),width:lerp(10,8,ss(0,1,p))-.7*push,yaw:0,pitch:0},labels:[]};
    },
    9:(t,beat,p,W)=>{
      show(root,town,gRoot,stack);
      const wB=W('breathe'), wM=W('more');
      gRoot.position.set(-1.6,0,0);
      guy.set({face:'shock',armL:2.7,armR:2.7,jump:0});
      cubes10.forEach((c,i)=>{
        const col=i%2,row=(i-col)/2, x0=1.1+col*1.0, y0=row*1.12;
        const wob=.05*Math.sin(t*9+i*1.7), yb=.05*Math.sin(t*6+i*.9);
        c.root.visible=true;
        if(i<2){
          const blue=t>=wB+.55;
          setCol(i,blue?0x4d96ff:0xffd43b);
          c.root.scale.setScalar(1);
          c.root.position.set(x0,y0+yb,0);
          c.root.rotation.set(0,0,wob);
          c.set({face:'happy',squash:.12*Math.sin(t*7+i)});
        }else{
          const st=wB+(9-i)*.095, on=t>=st;
          setCol(i,on?0x454b55:0xffd43b);
          const u=clamp((t-st)/.9,0,1), e=ss(0,1,u);
          const sc=Math.max(1e-4,1-ss(.18,1,u));
          c.root.scale.setScalar(sc);
          c.root.position.set(x0+(i%2?1:-1)*.35*e*e,y0+yb*(1-e)+1.35*e,0);
          c.root.rotation.set(0,0,wob+(on?u*3.2:0));
          c.set({face:on?'scared':'happy',squash:.12*Math.sin(t*7+i)*(1-e)});
        }
      });
      return {cam:{cx:lerp(.3,.34,ss(0,1,p)),cy:lerp(2.9,2.86,ss(0,1,p)),width:lerp(6.6,6.5,ss(0,1,p)),yaw:0,pitch:0},big:'8.4 KG',bigAt:wM,labels:[]};
    },
    10:(t,beat,p,W)=>{
      show(root,town,glassG,cellCubes);
      const wS=W('shrink'), wW=W('wait');
      cubes7.forEach((c,i)=>{
        const [ox,oy,oz]=offs[i];
        const u=ss(0,1,clamp((t-wS)/(.55+i*.03),0,1));
        const scale=Math.max(1e-4,lerp(1,.35,u));
        const awake=i===1&&t>=wW;
        const hop=awake?.18*Math.abs(Math.sin((t-wW)*8))*Math.exp(-(t-wW)*3):0;
        c.root.scale.setScalar(scale);
        c.root.position.set(gx+ox,oy+hop,gz+oz);
        c.root.rotation.set(0,0,.06*Math.sin(t*5+i*1.1));
        c.set({face:awake?'happy':t>=wS?'sleepy':'happy',squash:.08*Math.sin(t*5+i*1.3)});
      });
      return {cam:{cx:lerp(-20,-19.95,ss(0,1,p)),cy:lerp(2.9,2.8,ss(0,1,p)),width:lerp(6,5,ss(0,1,p)),yaw:0,pitch:0},labels:[]};
    },
    11:(t,beat,p,W)=>{
      show(root,town,gRoot,stack);
      gRoot.position.set(-1.3,0,0);
      const settleU=ss(.55,.8,p);
      guy.set({face:'happy',armL:0,armR:0,jump:.1*Math.abs(Math.sin((t-beat.start)*11))*(1-settleU)});
      cubes10.forEach((c,i)=>{
        const col=i%2,row=(i-col)/2, x0=1.1+col*1.0, y0=row*1.12;
        const yT=y0+.05*Math.sin(i*.9), rT=.05*Math.sin(i*1.7), qT=.12*Math.sin(i);
        const st=beat.start+i*.07, settle=st+.36;
        const u=clamp((t-st)/.36,0,1), e=ss(0,1,u);
        c.root.visible=true; setCol(i,0xffd43b);
        if(t>=settle){
          c.root.scale.setScalar(1);
          c.root.position.set(x0,yT,0);
          c.root.rotation.set(0,0,rT);
          c.set({face:'happy',squash:qT});
        }else if(t<st){
          c.root.scale.setScalar(1e-4);
          c.root.position.set(x0,yT,0);
          c.root.rotation.set(0,0,rT);
          c.set({face:'happy',squash:qT});
        }else{
          const startY=Math.min(5.15,yT+1.7);
          c.root.scale.setScalar(Math.max(1e-4,ss(0,.35,u)));
          c.root.position.set(x0+.5*Math.sin(i*2.1)*(1-e),lerp(startY,yT,u*u),0);
          c.root.rotation.set(0,0,rT+(1-e)*(2.5+i*.4));
          c.set({face:'happy',squash:qT+(1-e)*.1*Math.sin(t*12+i)});
        }
      });
      return {cam:{cx:lerp(.45,.3,ss(0,1,p)),cy:lerp(3,2.9,ss(0,1,p)),width:lerp(6.9,6.6,ss(0,1,p)),yaw:0,pitch:0},big:'10 KG',bigAt:beat.start,labels:[]};
    }
  };
  return {root,shots};
}
