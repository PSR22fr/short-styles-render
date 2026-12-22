import {THREE,mat,box,soft,ball,cyl,pill,ring,tube,onPath,card,words,group,show,toilet3,lung3,cross3,clamp,lerp,ss,pop,rnd,TAU} from './lib3.js';

const R9={rough:.9};

function lamp(root,color,intensity,pos,target,angle,shadow=false){
  const l=new THREE.SpotLight(color,intensity,0,angle,.55,1);
  l.position.set(...pos); l.target.position.set(...target);
  if(shadow){l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.0015;l.shadow.normalBias=.02;l.shadow.camera.near=.3;l.shadow.camera.far=40}
  root.add(l,l.target);
  const dx=pos[0]-target[0],dy=pos[1]-target[1],dz=pos[2]-target[2],h=Math.hypot(dx,dy,dz);
  const R=Math.tan(angle)*h*.92;
  const c=new THREE.Mesh(new THREE.ConeGeometry(R,h,36,1,true),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.06,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));
  c.position.set((pos[0]+target[0])/2,(pos[1]+target[1])/2,(pos[2]+target[2])/2);
  c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx,dy,dz).normalize());
  root.add(c);
  return l;
}

export function buildOffice(){
  const root=group();
  const floor=mat(0x101724,R9), wall=mat(0x162033,R9), wood=mat(0x3b2a20,R9), dark=mat(0x0c1018,R9);
  const paper=mat(0xd6cfbd,R9);
  root.add(box(18,.3,16,floor,0,-.15,1));
  root.add(box(18,9.5,.35,wall,0,4.75,-4.2));
  root.add(box(18,.32,.16,dark,0,.16,-4.0));
  root.add(soft(4,.18,1.5,.05,wood,0,2.11,-1.6));
  root.add(box(3.7,.62,.1,wood,0,1.72,-2.28));
  for(const x of[-1.72,1.72])root.add(box(.18,2.02,1.3,dark,x,1.01,-1.6));
  root.add(box(1.5,.3,.06,wood,0,1.95,-.86));
  root.add(ball(.07,mat(0xc8372d,R9),0,1.95,-.81));
  const boxc=mat(0x8a6b45,R9);
  root.add(soft(.78,.5,.56,.03,boxc,-1.25,2.5,-1.85));
  root.add(box(.62,.34,.05,paper,-1.25,2.86,-1.84));
  root.add(box(.5,.26,.05,mat(0xc8372d,R9),-1.33,2.83,-1.86));
  const lb=cyl(.22,.28,.1,dark,1.42,2.29,-1.5);
  const stem=cyl(.035,.035,.95,dark,1.42,2.78,-1.5); stem.rotation.z=-.18;
  const shade=cyl(.1,.34,.42,mat(0x2c3444,R9),1.1,3.2,-1.5); shade.rotation.z=-.42;
  root.add(lb,stem,shade);
  lamp(root,0xffbf6e,48,[1.02,3.05,-1.46],[.15,2.2,-1.5],.62,true);
  root.add(box(3.9,3.2,.16,dark,-1.05,4.55,-3.97));
  const blinds=card(3.4,2.95,(g,W,H)=>{g.fillStyle='#a6c8ff';for(let i=0;i<11;i++)g.fillRect(0,H*(.03+i*.09),W,H*.052)});
  blinds.position.set(-1.05,4.55,-3.85); root.add(blinds);
  root.add(box(.12,3.0,.14,dark,-1.05,4.55,-3.82));
  root.add(box(3.5,.12,.18,dark,-1.05,6.12,-3.8));
  return {root};
}

export function buildFigure(){
  const root=group(), body=group();
  const skin=mat(0xd8a37c,R9), coat=mat(0x1c2638,R9), dark=mat(0x0d1119,R9), hatm=mat(0x222a39,R9), red=mat(0xc8372d,R9), mattBelt=mat(0x0d1119,R9);
  body.add(pill(.19,.66,dark,-.24,.62,0),pill(.19,.66,dark,.24,.62,0));
  body.add(soft(.34,.2,.6,.08,dark,-.24,.1,.08),soft(.34,.2,.6,.08,dark,.24,.1,.08));
  body.add(cyl(.62,.99,2.55,coat,0,2.12,0));
  body.add(cyl(.46,.62,.42,coat,0,3.5,0));
  const belt=ring(.8,.06,mattBelt,0,2.35,0); belt.rotation.x=Math.PI/2; body.add(belt);
  body.add(box(.16,.62,.06,red,0,3.05,.58));
  body.add(box(.2,.2,.08,red,0,3.36,.56));
  body.add(cyl(.2,.25,.32,skin,0,3.62,0));
  const head=ball(.42,skin,0,3.92,0); head.scale.set(.92,1.12,.95); body.add(head);
  const hat=group();
  hat.add(cyl(.7,.7,.07,hatm,0,4.2,0),cyl(.37,.44,.56,hatm,0,4.5,0),cyl(.45,.45,.13,red,0,4.29,0));
  hat.rotation.z=.045; body.add(hat);
  const armL=group(), armR=group();
  armL.position.set(-.68,3.28,0); armR.position.set(.68,3.28,0);
  armL.add(pill(.19,.9,coat,0,-.72,0),ball(.17,skin,0,-1.38,0));
  armR.add(pill(.19,.9,coat,0,-.72,0),ball(.17,skin,0,-1.38,0));
  armL.rotation.z=-.1;
  body.add(armL,armR);
  root.add(body);
  const set=({turn=0,lean=0,arm=0}={})=>{
    root.rotation.y=turn;
    body.rotation.x=lean;
    armR.rotation.x=-clamp(arm,0,1)*1.55;
    armR.rotation.z=.08*clamp(arm,0,1);
  };
  set();
  return {root,set};
}

export function buildScale(){
  const root=group();
  const metal=mat(0x3b4658,R9), dark=mat(0x161c26,R9), face=mat(0xd9d2bd,R9), red=mat(0xc8372d,R9);
  root.add(cyl(2.7,2.7,.12,dark,0,-.06,0));
  root.add(soft(3,.4,3,.15,metal,0,.2,0));
  root.add(soft(.62,.14,.62,.05,metal,-1.9,.07,-1.1));
  root.add(cyl(.15,.2,2.65,metal,-1.9,1.42,-1.1));
  root.add(soft(.86,.86,.32,.14,metal,-1.9,2.85,-1.1));
  const dial=cyl(.37,.37,.06,face,-1.9,2.85,-.92); dial.rotation.x=Math.PI/2; root.add(dial);
  root.add(ring(.38,.045,dark,-1.9,2.85,-.9));
  for(let i=0;i<9;i++){
    const a=lerp(.8,-.8,i/8);
    const t=box(.035,.09,.03,dark,-1.9+Math.sin(a)*.29,2.85+Math.cos(a)*.29,-.885);
    t.rotation.z=a; root.add(t);
  }
  const needle=group(); needle.position.set(-1.9,2.85,-.85);
  needle.add(box(.055,.46,.035,red,0,.2,0),ball(.055,red,0,0,.03));
  root.add(needle);
  const blocks=[];
  for(let l=0;l<5;l++)for(let c=0;c<2;c++){
    const m=mat(0xe0a030,{rough:.9,glow:0xe0a030,glowI:.28});
    const x=(c?1:-1)*.66, y=.4+.275+l*.55;
    const b=soft(1.2,.55,.9,.12,m,x,y,0);
    b.userData={l,c,x,y}; blocks.push(b); root.add(b);
  }
  lamp(root,0xffc46b,56,[.5,7,1.8],[0,1.3,0],.62,true);
  const set=({gone=0}={})=>{
    const g=clamp(gone,0,10);
    for(const b of blocks){
      const {l,c,x,y}=b.userData, rank=(4-l)*2+c, f=clamp(g-rank,0,1);
      b.visible=f<.999;
      b.position.set(x,y+f*1.15,0);
      const s=Math.max(.001,1-f*.93); b.scale.set(s,s,s);
      b.material.transparent=f>.001; b.material.opacity=1-f*.85; b.material.depthWrite=f<=.001;
    }
    needle.rotation.z=lerp(.78,-.78,g/10);
  };
  set();
  return {root,set};
}

export function buildBoard(){
  const root=group();
  const wood=mat(0x4a3223,R9), cork=mat(0x8a5a34,R9), red=mat(0xc8372d,R9), pinM=mat(0xd9b25a,R9);
  root.add(soft(6.2,7.2,.24,.06,wood,0,0,-.08));
  root.add(soft(5.6,6.6,.16,.04,cork,0,0,.05));
  root.add(box(6.55,.34,.42,wood,0,3.62,0),box(6.55,.34,.42,wood,0,-3.62,0));
  root.add(box(.34,7.2,.42,wood,-3.22,0,0),box(.34,7.2,.42,wood,3.22,0,0));
  const arm=card(2.4,2.1,(x,W,H)=>{
    x.fillStyle='#ddd6c6'; x.fillRect(0,0,W,H);
    x.fillStyle='#b9b2a2'; x.fillRect(0,H*.82,W,H*.18);
    x.strokeStyle='#f2ede0'; x.lineWidth=W*.035; x.strokeRect(W*.025,H*.03,W*.95,H*.94);
    x.lineCap='round'; x.lineJoin='round';
    x.strokeStyle='#b07a55'; x.lineWidth=W*.19;
    x.beginPath(); x.moveTo(W*.27,H*.84); x.lineTo(W*.43,H*.57); x.stroke();
    x.lineWidth=W*.15;
    x.beginPath(); x.moveTo(W*.43,H*.57); x.lineTo(W*.67,H*.25); x.stroke();
    x.fillStyle='#b07a55'; x.beginPath(); x.arc(W*.69,H*.23,W*.11,0,7); x.fill();
    x.fillStyle='#d9a078';
    x.beginPath(); x.ellipse(W*.42,H*.47,W*.17,H*.2,-.5,0,7); x.fill();
    x.beginPath(); x.arc(W*.24,H*.86,W*.18,0,7); x.fill();
    x.strokeStyle='#f0c09a'; x.lineWidth=W*.04;
    x.beginPath(); x.moveTo(W*.36,H*.56); x.quadraticCurveTo(W*.42,H*.38,W*.51,H*.43); x.stroke();
  });
  arm.position.set(-1.5,1.4,.24); arm.rotation.z=.07; root.add(arm);
  const wc=card(2.0,2.3,(x,W,H)=>{
    x.fillStyle='#d9d4c8'; x.fillRect(0,0,W,H);
    x.strokeStyle='#f2ede0'; x.lineWidth=W*.04; x.strokeRect(W*.025,H*.025,W*.95,H*.95);
    const br='#eef2f4', sh='#9aa9b6';
    x.fillStyle=sh; x.fillRect(W*.26,H*.12,W*.48,H*.28);
    x.fillStyle=br; x.fillRect(W*.29,H*.1,W*.42,H*.26);
    x.fillStyle=sh; x.beginPath(); x.ellipse(W*.5,H*.55,W*.27,H*.23,0,0,7); x.fill();
    x.fillStyle=br; x.beginPath(); x.ellipse(W*.5,H*.53,W*.25,H*.21,0,0,7); x.fill();
    x.fillStyle=sh; x.beginPath(); x.ellipse(W*.5,H*.53,W*.14,H*.11,0,0,7); x.fill();
    x.fillStyle=sh; x.beginPath(); x.moveTo(W*.37,H*.7); x.lineTo(W*.63,H*.7); x.lineTo(W*.58,H*.92); x.lineTo(W*.42,H*.92); x.closePath(); x.fill();
    x.fillStyle=br; x.beginPath(); x.ellipse(W*.5,H*.3,W*.2,H*.11,0,0,7); x.fill();
    x.fillStyle='#c9a24a'; x.fillRect(W*.66,H*.26,W*.08,H*.045);
  });
  wc.position.set(1.5,-.6,.24); wc.rotation.z=-.05; root.add(wc);
  const note=(x,y,r,accent)=>{
    const c=card(1.2,1.0,(g,W,H)=>{
      g.fillStyle='#e6dfcb'; g.fillRect(0,0,W,H);
      g.strokeStyle='#9c937c'; g.lineWidth=H*.03; g.lineCap='round';
      for(let i=0;i<4;i++){g.beginPath(); g.moveTo(W*.14,H*(.26+i*.17)); g.lineTo(W*(i===1?.6:.82),H*(.26+i*.17)); g.stroke()}
      if(accent){g.strokeStyle='#c8372d'; g.lineWidth=H*.05; g.beginPath(); g.arc(W*.72,H*.66,H*.15,0,7); g.stroke()}
    });
    c.position.set(x,y,.22); c.rotation.z=r; root.add(c);
  };
  note(-2.15,-1.95,.08,false);
  note(1.9,1.38,-.1,true);
  note(.15,-2.85,.04,false);
  const pin=(x,y)=>{root.add(ball(.085,pinM,x,y,.38))};
  pin(-1.5,2.33); pin(1.5,.43); pin(-2.15,-1.42); pin(1.9,1.9); pin(.15,-2.32);
  const str=(a,b,dip)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2,.55+dip]; root.add(tube([[a[0],a[1],.36],m,[b[0],b[1],.36]],.022,red))};
  str([-1.5,2.33],[1.5,.43],.04);
  str([-1.5,2.33],[1.9,1.9],.08);
  str([1.5,.43],[-2.15,-1.42],.06);
  str([-2.15,-1.42],[.15,-2.32],.1);
  const light=new THREE.PointLight(0xffb066,26,0,1); light.position.set(0,1.8,4.4); root.add(light);
  return {root};
}
