import {THREE,mat,box,soft,ball,cyl,pill,ring,tube,onPath,card,words,group,show,toilet3,lung3,cross3,clamp,lerp,ss,pop,rnd,TAU} from './lib3.js';

const COL={grass:0x58b84e,road:0x70757c,curb:0xdfe4ea,dash:0xfff3c4,trunk:0x8b5a2b,leafA:0x3fa63f,leafB:0x5cc44f,cloud:0xffffff,white:0xf4f8fb,post:0x8a6238,door:0x6b4226,win:0xbfe8ff};
const HOUSE=[0xff6b6b,0xffd166,0x6bcb77,0x4d96ff,0xb388ff,0xff9f43,0x00c2a8,0xf78fb3,0x7ed957,0xf5e6c8,0xe76f51];
const ROOF=[0x7a3b2e,0x444b6e,0xb7410e,0x5c4033,0x2f3e46];

function guyFace(kind){
  return (x,W,H)=>{
    const ink='#201a26', lw=W*.055;
    x.lineCap='round'; x.lineJoin='round'; x.fillStyle=ink; x.strokeStyle=ink; x.lineWidth=lw;
    const eye=(u,v,rx,ry)=>{x.beginPath();x.ellipse(W*u,H*v,W*rx,H*ry,0,0,TAU);x.fill()};
    if(kind==='happy'){
      eye(.31,.40,.062,.085); eye(.69,.40,.062,.085);
      x.beginPath();x.moveTo(W*.30,H*.64);x.quadraticCurveTo(W*.5,H*.90,W*.70,H*.64);x.stroke();
    }else if(kind==='shock'){
      x.fillStyle='#fff';
      x.beginPath();x.ellipse(W*.31,H*.40,W*.10,H*.125,0,0,TAU);x.fill();
      x.beginPath();x.ellipse(W*.69,H*.40,W*.10,H*.125,0,0,TAU);x.fill();
      x.fillStyle=ink;
      x.beginPath();x.arc(W*.31,H*.42,W*.042,0,TAU);x.fill();
      x.beginPath();x.arc(W*.69,H*.42,W*.042,0,TAU);x.fill();
      x.beginPath();x.ellipse(W*.5,H*.74,W*.075,H*.10,0,0,TAU);x.fill();
    }else if(kind==='sad'){
      eye(.32,.43,.058,.075); eye(.68,.43,.058,.075);
      x.beginPath();x.moveTo(W*.20,H*.27);x.lineTo(W*.40,H*.36);x.stroke();
      x.beginPath();x.moveTo(W*.80,H*.27);x.lineTo(W*.60,H*.36);x.stroke();
      x.beginPath();x.moveTo(W*.34,H*.78);x.quadraticCurveTo(W*.5,H*.62,W*.66,H*.78);x.stroke();
    }else{
      x.beginPath();x.ellipse(W*.31,H*.43,W*.065,H*.042,0,0,TAU);x.fill();
      x.beginPath();x.ellipse(W*.69,H*.43,W*.065,H*.042,0,0,TAU);x.fill();
      x.beginPath();x.moveTo(W*.21,H*.33);x.quadraticCurveTo(W*.31,H*.29,W*.40,H*.34);x.stroke();
      x.beginPath();x.moveTo(W*.60,H*.34);x.quadraticCurveTo(W*.69,H*.29,W*.79,H*.33);x.stroke();
      x.beginPath();x.moveTo(W*.34,H*.72);x.quadraticCurveTo(W*.55,H*.82,W*.68,H*.65);x.stroke();
      x.beginPath();x.moveTo(W*.68,H*.65);x.lineTo(W*.73,H*.62);x.stroke();
    }
  };
}

function fatFace(kind){
  return (x,W,H)=>{
    const ink='#3a2a14';
    x.lineCap='round'; x.lineJoin='round'; x.fillStyle=ink; x.strokeStyle=ink; x.lineWidth=W*.06;
    const dot=(u,v,rx,ry)=>{x.beginPath();x.ellipse(W*u,H*v,W*rx,H*ry,0,0,TAU);x.fill()};
    const loop=(u,v,rx,ry)=>{x.beginPath();x.ellipse(W*u,H*v,W*rx,H*ry,0,0,TAU);x.fill();x.stroke()};
    if(kind==='happy'){
      dot(.34,.42,.065,.09); dot(.66,.42,.065,.09);
      x.beginPath();x.moveTo(W*.33,H*.62);x.quadraticCurveTo(W*.5,H*.86,W*.67,H*.62);x.stroke();
    }else if(kind==='scared'){
      x.fillStyle='#fff'; loop(.34,.41,.115,.14); loop(.66,.41,.115,.14);
      x.fillStyle=ink; dot(.34,.43,.04,.05); dot(.66,.43,.04,.05);
      x.beginPath();x.moveTo(W*.22,H*.24);x.lineTo(W*.42,H*.30);x.stroke();
      x.beginPath();x.moveTo(W*.78,H*.24);x.lineTo(W*.58,H*.30);x.stroke();
      x.beginPath();x.ellipse(W*.5,H*.74,W*.07,H*.095,0,0,TAU);x.fill();
      x.fillStyle='#63c7ff';
      x.beginPath();x.moveTo(W*.88,H*.30);x.quadraticCurveTo(W*.97,H*.42,W*.88,H*.46);x.quadraticCurveTo(W*.79,H*.42,W*.88,H*.30);x.fill();
    }else{
      for(const u of [.34,.66]){x.beginPath();x.moveTo(W*(u-.095),H*.42);x.quadraticCurveTo(W*u,H*.53,W*(u+.095),H*.42);x.stroke();}
      x.beginPath();x.ellipse(W*.5,H*.72,W*.05,H*.065,0,0,TAU);x.fill();
    }
  };
}

export function buildGuy(o={}){
  const shirt=o.shirt??0xe23b3b, skin=o.skin??0xffc99a, hair=o.hair??0x2a2320, pants=0x2f4a7a, shoe=0x2a2622;
  const root=group(), rig=group(); root.add(rig);
  const legs=[-0.5,0.5].map(x=>{
    const p=group(); p.position.set(x,1.9,0);
    p.add(box(.78,1.62,.86,mat(pants,{rough:.65}),0,-.84,0));
    p.add(box(.86,.3,1.0,mat(shoe,{rough:.6}),0,-1.72,.06));
    rig.add(p); return p;
  });
  rig.add(box(2,2,1,mat(shirt,{rough:.6}),0,2.9,0));
  const arm=x=>{
    const p=group(); p.position.set(x,3.74,0);
    p.add(box(.6,.72,.72,mat(shirt,{rough:.6}),0,-.3,0));
    p.add(box(.52,1.02,.62,mat(skin,{rough:.6}),0,-1.1,0));
    p.add(box(.56,.34,.66,mat(skin,{rough:.6}),0,-1.7,0));
    rig.add(p); return p;
  };
  const armL=arm(-1.28), armR=arm(1.28);
  rig.add(soft(1.25,1.25,1.25,.16,mat(skin,{rough:.6}),0,4.37,0));
  rig.add(box(1.27,.28,1.27,mat(hair,{rough:.7}),0,4.84,-.02));
  const fg=group(); rig.add(fg);
  const cards={};
  for(const k of ['happy','shock','sad','smug']){
    const c=card(.98,.95,guyFace(k),{x:0,y:4.38,z:.634}); c.visible=false; cards[k]=c; fg.add(c);
  }
  let cur='happy';
  const set=(p={})=>{
    const {walk=0,armL:aL,armR:aR,face,jump=0}=p;
    const sw=Math.sin(walk), bounce=walk?Math.abs(Math.sin(walk*2))*.07:0;
    legs[0].rotation.x=sw*.55; legs[1].rotation.x=-sw*.55;
    armL.rotation.x=-(aL===undefined?-sw*.5:clamp(aL,0,Math.PI));
    armR.rotation.x=-(aR===undefined?sw*.5:clamp(aR,0,Math.PI));
    rig.position.set(0,jump+bounce,0);
    if(face&&cards[face])cur=face;
    show(fg,cards[cur]);
  };
  set();
  return {root,set};
}

export function buildFatCube(){
  const root=group(), sq=group(); root.add(sq);
  const cy=.18+.5;
  sq.add(box(.24,.18,.28,mat(0x6b4a2a,{rough:.6}),-.27,.09,0));
  sq.add(box(.24,.18,.28,mat(0x6b4a2a,{rough:.6}),.27,.09,0));
  sq.add(soft(1,1,1,.2,mat(0xffd43b,{rough:.55}),0,cy,0));
  const cards={};
  for(const k of ['happy','scared','sleepy']){
    const c=card(.86,.8,fatFace(k),{x:0,y:cy+.06,z:.512}); c.visible=false; cards[k]=c; sq.add(c);
  }
  let cur='happy';
  const set=(p={})=>{
    const {face,squash=0}=p;
    if(face&&cards[face])cur=face;
    for(const k in cards)cards[k].visible=k===cur;
    const s=clamp(squash,-1,1);
    sq.scale.set(1+.3*s,1-.42*s,1+.3*s);
  };
  set();
  return {root,set};
}

export function buildTown(){
  const root=group();
  root.add(box(120,.5,120,mat(COL.grass,{rough:.8}),0,-.25,0));
  root.add(box(120,.1,4.2,mat(COL.road,{rough:.85}),0,.05,1));
  root.add(box(120,.12,.22,mat(COL.curb,{rough:.7}),0,.06,-1.15));
  root.add(box(120,.12,.22,mat(COL.curb,{rough:.7}),0,.06,3.15));
  const dashM=mat(COL.dash,{rough:.6,glow:COL.dash,glowI:.15});
  for(let i=0;i<20;i++)root.add(box(2.6,.06,.34,dashM,-57+i*6,.12,1));
  const doorM=mat(COL.door,{rough:.6}), winM=mat(COL.win,{rough:.25,glow:0x9fd8ff,glowI:.45});
  for(let i=0;i<11;i++){
    const x=-30+i*6, r1=rnd(i*17+3), r2=rnd(i*31+7), r3=rnd(i*53+11);
    const w=4.2+r1*.8, h=3.2+r2*2.2, d=4.2;
    const bc=mat(HOUSE[i%HOUSE.length],{rough:.6}), rc=mat(ROOF[(i+2)%ROOF.length],{rough:.6});
    root.add(box(w,h,d,bc,x,h/2,-9));
    root.add(box(w+.7,.45,d+.7,rc,x,h+.225,-9));
    root.add(box(w*.58,.5,d*.58,rc,x,h+.7,-9));
    const fz=-9+d/2+.03, dx=x+(r3-.5)*w*.4, side=r3>.5?1:-1;
    root.add(box(.95,1.9,.1,doorM,dx,.95,fz));
    root.add(box(1.05,1.0,.1,winM,x+side*w*.28,h*.62,fz));
  }
  const trunkM=mat(COL.trunk,{rough:.75}), la=mat(COL.leafA,{rough:.65}), lb=mat(COL.leafB,{rough:.65});
  const tree=(x,z,s)=>{
    root.add(box(.52*s,2.2*s,.52*s,trunkM,x,1.1*s,z));
    root.add(soft(2.6*s,1.5*s,2.4*s,.12*s,la,x,2.55*s,z));
    root.add(soft(1.95*s,1.25*s,1.8*s,.12*s,lb,x,3.65*s,z));
    root.add(soft(1.15*s,.95*s,1.1*s,.1*s,la,x,4.55*s,z));
  };
  for(let i=0;i<10;i++){const s=.75+rnd(i*29+5)*.45; tree(-27+i*6+(rnd(i*41+9)-.5)*2.2,-13.5-rnd(i*61+13)*2.2,s);}
  for(let i=0;i<6;i++){const s=.8+rnd(i*23+7)*.5; tree(-30+i*12+rnd(i*37+3)*4,-18-rnd(i*71+1)*4,s);}
  const cm=mat(COL.cloud,{rough:.95,glow:0xffffff,glowI:.22});
  const puffs=[[0,0,0,3.2,1.15,1.7],[-2.2,-.18,.2,2.4,1.0,1.4],[2.3,-.12,.1,2.5,1.05,1.5],[.7,.55,-.2,2.0,.95,1.3]];
  for(let i=0;i<5;i++){
    const cx=-34+i*17+(rnd(i*43+5)-.5)*5, cy=19+rnd(i*67+3)*4.5, cz=-28-rnd(i*19+11)*8;
    for(const [dx,dy,dz,w,h,d] of puffs)root.add(soft(w,h,d,.36,cm,cx+dx,cy+dy,cz+dz));
  }
  return root;
}

export function buildSign(str='',color=0xffc928){
  const root=group(), col=color??0xffc928;
  const c=new THREE.Color(col), lum=.2126*c.r+.7152*c.g+.0722*c.b;
  const txt=lum>.58?'#1b1f2a':'#ffffff';
  root.add(box(.32,2.3,.32,mat(COL.post,{rough:.7}),0,1.15,0));
  root.add(soft(3.4,1.2,.26,.1,mat(col,{rough:.5}),0,2.55,0));
  const wc=words(String(str??''),3.0,.95,{color:txt});
  wc.position.set(0,2.55,.145); root.add(wc);
  return root;
}

export function buildLungGate(){
  const root=group();
  const white=mat(COL.white,{rough:.45}), inner=mat(0x8fd0ff,{rough:.35,glow:0x3f9be6,glowI:.6});
  const pinkA=mat(0xff86a3,{rough:.5}), pinkB=mat(0xff6b90,{rough:.5}), pinkC=mat(0xffa3ba,{rough:.5});
  root.add(soft(3.2,4.0,2.2,.14,white,0,2.0,0));
  root.add(soft(4.4,.85,2.5,.14,white,0,4.4,0));
  root.add(soft(1.2,1.1,.9,.1,white,0,5.3,0));
  root.add(box(2.2,3.3,.12,inner,0,1.65,1.11));
  const lungBlock=s=>{
    const g=group();
    g.add(soft(2.1,1.3,1.7,.16,pinkB,s*3.75,.65,0));
    g.add(soft(1.5,1.5,1.6,.16,pinkA,s*2.75,.75,0));
    g.add(soft(2.8,1.9,1.9,.18,pinkA,s*3.45,2.1,0));
    g.add(soft(2.4,1.7,1.8,.18,pinkB,s*3.3,3.8,0));
    g.add(soft(1.7,1.3,1.6,.16,pinkC,s*3.0,5.2,0));
    return g;
  };
  root.add(lungBlock(-1),lungBlock(1));
  root.add(soft(4.0,1.2,.36,.12,mat(0xffffff,{rough:.45}),0,6.35,.15));
  const wc=words('LUNGS',3.5,.98,{color:'#e0245e'});
  wc.position.set(0,6.35,.345); root.add(wc);
  return root;
}
