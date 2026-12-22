import {THREE,mat,box,ball,cyl,tube,card,group,show,clamp,lerp,ss,pop,rnd,TAU,outline,lung3} from './lib3.js';
import {buildDude,buildBlob,buildRoom,buildCave} from './kit.js';

const INK='#15110f';
const ink=(x,fill,lw=14)=>{x.fillStyle=fill;x.fill();if(lw){x.lineWidth=lw;x.strokeStyle=INK;x.lineJoin='round';x.lineCap='round';x.stroke();}};
function drawWaterDrop(x,W,H){
  const lw=Math.max(9,Math.min(14,W*.08)),cx=W/2;
  x.beginPath();x.moveTo(cx,H*.04);
  x.bezierCurveTo(cx+W*.06,H*.22,cx+W*.38,H*.42,cx+W*.38,H*.66);x.bezierCurveTo(cx+W*.38,H*.88,cx+W*.2,H*.96,cx,H*.96);
  x.bezierCurveTo(cx-W*.2,H*.96,cx-W*.38,H*.88,cx-W*.38,H*.66);x.bezierCurveTo(cx-W*.38,H*.42,cx-W*.06,H*.22,cx,H*.04);
  x.closePath();ink(x,'#3fa9e6',lw);
  x.beginPath();x.ellipse(cx-W*.18,H*.58,W*.07,H*.13,-.3,0,TAU);x.fillStyle='rgba(255,255,255,.45)';x.fill();
  [cx-W*.14,cx+W*.14].forEach(ex=>{
    x.beginPath();x.ellipse(ex,H*.58,W*.115,H*.12,0,0,TAU);ink(x,'#fff',Math.max(8,lw-3));
    x.beginPath();x.arc(ex+(ex<cx?-W*.015:W*.015),H*.6,W*.045,0,TAU);x.fillStyle=INK;x.fill();
    x.beginPath();x.arc(ex-W*.03,H*.56,W*.018,0,TAU);x.fillStyle='#fff';x.fill();
  });
  x.beginPath();x.arc(cx,H*.74,W*.12,.12*Math.PI,.88*Math.PI);x.lineWidth=Math.max(8,lw-2);x.strokeStyle=INK;x.lineCap='round';x.stroke();
}
function drawDrop(x,W,H){
  const cx=W/2;
  x.beginPath();x.moveTo(cx,H*.04);
  x.bezierCurveTo(cx+W*.08,H*.28,cx+W*.4,H*.5,cx+W*.4,H*.7);x.bezierCurveTo(cx+W*.4,H*.9,cx+W*.2,H*.97,cx,H*.97);
  x.bezierCurveTo(cx-W*.2,H*.97,cx-W*.4,H*.9,cx-W*.4,H*.7);x.bezierCurveTo(cx-W*.4,H*.5,cx-W*.08,H*.28,cx,H*.04);
  x.closePath();ink(x,'#4db8f0',8);
  x.beginPath();x.ellipse(cx-W*.14,H*.65,W*.07,H*.13,-.3,0,TAU);x.fillStyle='rgba(255,255,255,.5)';x.fill();
}
function drawCloud(x,W,H){
  const lw=Math.max(6,Math.min(14,W*.05)),bs=H*.2;
  const puffs=[[.26,.62,.88],[.43,.42,1.05],[.63,.44,1.0],[.78,.64,.85],[.52,.68,1.05],[.34,.75,.72]];
  puffs.forEach(([px,py,k])=>{x.beginPath();x.arc(px*W,py*H,bs*k+6,0,TAU);x.fillStyle=INK;x.fill();});
  puffs.forEach(([px,py,k])=>{x.beginPath();x.arc(px*W,py*H,bs*k,0,TAU);x.fillStyle='#b9c3cd';x.fill();});
  puffs.slice(0,3).forEach(([px,py,k])=>{x.beginPath();x.arc(px*W-bs*k*.2,py*H-bs*k*.25,bs*k*.45,0,TAU);x.fillStyle='rgba(255,255,255,.22)';x.fill();});
  [W*.43,W*.59].forEach((ex,i)=>{
    const ey=H*.56,ew=Math.max(5,bs*.65),eh=Math.max(7,bs*.8);
    x.beginPath();x.ellipse(ex,ey,ew,eh,0,0,TAU);ink(x,'#fff',Math.max(6,lw*.75));
    x.beginPath();x.arc(ex+(i?ew*.15:-ew*.15),ey+eh*.15,Math.max(3,bs*.24),0,TAU);x.fillStyle=INK;x.fill();
  });
  x.beginPath();x.arc(W*.51,H*.77,bs*.34,.12*Math.PI,.88*Math.PI);x.lineWidth=Math.max(6,lw*.8);x.strokeStyle=INK;x.lineCap='round';x.stroke();
}
const put=(b,x,y,z,k,sq,face)=>{b.set({face,squash:sq});const s=Math.max(sq,1e-4);b.root.scale.set(k/Math.sqrt(s),k*s,1);b.root.position.set(x,y,z);};
const hex=(cx,cy,r)=>[[cx,cy],...Array.from({length:6},(_,k)=>{const a=k*Math.PI/3+Math.PI/6;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r];})];

export function build(){
  const root=group();
  const room=buildRoom();root.add(room.root);
  const cave=buildCave();root.add(cave.root);
  const dude=buildDude();root.add(dude.root);
  const blobs=[];for(let i=0;i<10;i++){const b=buildBlob();blobs.push(b);root.add(b.root);}
  const bubbles=[];for(let i=0;i<7;i++){const b=ball(1,mat(0xffc4dc,{opacity:.38,rough:.12}));bubbles.push(b);root.add(b);}

  const tableG=group();
  const wood=mat(0xa8602f),woodD=mat(0x7a4422),silver=mat(0xd8dee4,{metal:.85,rough:.22});
  tableG.add(cyl(1.78,1.78,.16,wood,0,1.52,.25),cyl(1.84,1.84,.07,mat(0x6b3f7a),0,1.43,.25),cyl(.2,.32,1.38,woodD,0,.72,.25),cyl(.64,.74,.1,woodD,0,.07,.25));
  const lidGeo=new THREE.SphereGeometry(.62,32,18,0,TAU,0,Math.PI/2);
  const makeLid=x=>{const g=group();const m=new THREE.Mesh(lidGeo,silver);m.castShadow=m.receiveShadow=true;outline(m,.045);g.add(m,ball(.1,silver,0,.66,0),cyl(.64,.64,.05,silver,0,.02,0));g.position.set(x,1.6,.22);return g;};
  const lidL=makeLid(-1.3),lidR=makeLid(1.3);
  const waterG=group(card(1.05,1.3,(x,W,H)=>drawWaterDrop(x,W,H),{x:0,y:.65,z:0}));
  waterG.position.set(-1.3,1.6,.34);waterG.scale.setScalar(1e-4);
  const cloudChar=group(card(1.75,1.2,(x,W,H)=>drawCloud(x,W,H),{x:0,y:.6,z:0}));
  cloudChar.position.set(1.3,1.7,.34);cloudChar.scale.setScalar(1e-4);
  tableG.add(lidL,lidR,waterG,cloudChar);root.add(tableG);

  const dropsG=group();
  const dropBase=card(.34,.46,(x,W,H)=>drawDrop(x,W,H),{ppu:140});
  for(let i=0;i<24;i++)dropsG.add(dropBase.clone());
  const drops=dropsG.children;root.add(dropsG);

  const lungsG=group();
  const lungL=lung3(-1),lungR=lung3(1);
  lungsG.add(lungL,lungR,tube([[0,3.45,-.1],[0,4.05,-.02],[0,4.65,-.05],[0,5.15,-.12]],.2,mat(0xe86a7c)));
  const co2Base=card(.7,.48,(x,W,H)=>drawCloud(x,W,H),{ppu:150}),co2Lung=[];
  for(let i=0;i<14;i++){const m=co2Base.clone();lungsG.add(m);co2Lung.push(m);}
  root.add(lungsG);

  const cloudG=group();
  const cloudBase=card(.85,.58,(x,W,H)=>drawCloud(x,W,H),{ppu:150});
  for(let i=0;i<8;i++)cloudG.add(cloudBase.clone());
  const clouds9=cloudG.children;root.add(cloudG);

  const rows=[4,3,2,1],pile=[];
  rows.forEach((n,row)=>{for(let j=0;j<n;j++)pile.push({x:1.5+(j-(n-1)/2)*.96,y:row*.62,z:.3+row*.04});});
  const hexPts=hex(0,3.2,2.05);

  const shots={
    6:(t,beat,p,W)=>{
      const waterW=W('water'),carbonW=W('carbon');
      show(root,room.root,tableG);
      const cam={cx:0,cy:lerp(2.48,2.36,p),width:lerp(5.6,5,ss(0,.92,p))-.12*Math.sin(p*Math.PI),yaw:lerp(-10,9,ss(0,1,p)),pitch:lerp(2.5,-1.5,p)};
      const lu=ss(waterW,waterW+.38,t);
      lidL.position.set(-1.3-1.1*lu,1.6+2.0*lu,.22);lidL.rotation.set(.45*lu,0,1.6*lu);
      const ru=ss(carbonW,carbonW+.38,t);
      lidR.position.set(1.3+1.1*ru,1.6+2.0*ru,.22);lidR.rotation.set(.45*ru,0,-1.6*ru);
      waterG.scale.setScalar(Math.max(1e-4,pop(t,waterW,.3)));
      waterG.position.y=1.6+.06*Math.sin(t*4);waterG.rotation.z=.04*Math.sin(t*3);
      cloudChar.scale.setScalar(Math.max(1e-4,pop(t,carbonW,.3)));
      cloudChar.position.y=1.7+.07*Math.sin(t*3.5+1);
      return {cam,labels:[
        {text:'WATER',x:-1.3,y:2.65,z:.45,at:waterW,dx:-110,dy:-180},
        {text:'CO2',x:1.3,y:2.62,z:.45,at:carbonW,dx:100,dy:-180}
      ]};
    },
    7:(t,beat,p,W)=>{
      const sweatW=W('sweat'),peeW=W('pee'),breathW=W('breath');
      show(root,room.root,dude.root,dropsG);
      const cam={cx:lerp(-.1,.1,p),cy:lerp(3.08,2.94,p),width:lerp(5.4,5,ss(0,.92,p)),yaw:lerp(-9,8,ss(0,1,p)),pitch:lerp(2,-2,p)};
      dude.root.position.set(0,0,0);
      let hit=0;[sweatW,peeW,breathW].forEach(w=>{hit=Math.max(hit,Math.max(0,1-Math.abs(t-w)/.25));});
      dude.set({pose:'shock',squash:1+.03*Math.sin(t*10)+.05*hit});
      for(let i=0;i<9;i++){
        const m=drops[i],start=sweatW+i*.05,u=clamp((t-start)/.8,0,1);
        if(u<=0){m.scale.setScalar(1e-4);m.position.set(0,0,0);continue;}
        const side=i%2?1:-1,r=rnd(i+1);
        m.position.set(side*(.32+(1.3+.5*r)*u),3.95+.75*Math.sin(u*Math.PI*.9)-1.55*u*u+.1*(r-.5),.55+.2*r);
        m.scale.setScalar(Math.max(1e-4,pop(t,start,.16)*(1-ss(.8,1,u))*(.8+.3*r)));m.rotation.z=side*.5*u;
      }
      for(let i=0;i<7;i++){
        const m=drops[9+i],start=peeW+i*.055,u=clamp((t-start)/.75,0,1);
        if(u<=0){m.scale.setScalar(1e-4);m.position.set(0,0,0);continue;}
        const r=rnd(i+31);
        m.position.set(.15+(.9+.6*r)*u,1.55-.95*u*u+.28*Math.sin(u*Math.PI)+.1*r,.55+.2*r);
        m.scale.setScalar(Math.max(1e-4,pop(t,start,.16)*(1-ss(.82,1,u))*(.75+.3*r)));m.rotation.z=-.35*u;
      }
      for(let i=0;i<8;i++){
        const m=drops[16+i],start=breathW+i*.05,u=clamp((t-start)/.8,0,1);
        if(u<=0){m.scale.setScalar(1e-4);m.position.set(0,0,0);continue;}
        const r=rnd(i+71);
        m.position.set(.15+(1.55+.5*r)*u,3.72+.35*Math.sin(u*Math.PI)+.35*u+.35*(r-.5)*u,.55+.2*r);
        m.scale.setScalar(Math.max(1e-4,pop(t,start,.16)*(1-ss(.82,1,u))*(.8+.3*r)));m.rotation.z=-.15*u;
      }
      let labels=[];
      if(t>=breathW)labels=[{text:'BREATH',x:.25,y:3.6,z:.6,at:breathW,dx:120,dy:-200}];
      else if(t>=peeW)labels=[{text:'PEE',x:.3,y:1.35,z:.6,at:peeW,dx:120,dy:-170}];
      else if(t>=sweatW)labels=[{text:'SWEAT',x:.4,y:3.8,z:.6,at:sweatW,dx:110,dy:-210}];
      return {cam,labels};
    },
    8:(t,beat,p,W)=>{
      const onlyW=W('only'),lungsW=W('lungs');
      show(root,cave.root,lungsG);
      const cam={cx:lerp(-.12,.12,p),cy:lerp(3.52,3.34,p),width:lerp(7,5.8,ss(0,.92,p))-.12*Math.sin(p*Math.PI),yaw:lerp(-10,9,ss(0,1,p)),pitch:lerp(2,-2,p)};
      const br=1+.06*Math.sin(t*3.1-.6),s=1.1,sy=1+.03*Math.sin(t*3.1);
      lungL.position.set(-.85,3.0,0);lungR.position.set(.85,3.0,0);
      lungL.scale.set(s*br,s*sy,s);lungR.scale.set(s*br,s*sy,s);
      lungL.rotation.z=-.04*Math.sin(t*3.1);lungR.rotation.z=.04*Math.sin(t*3.1);
      for(let i=0;i<14;i++){
        const m=co2Lung[i],start=onlyW+i*.12,u=clamp((t-start)/1.45,0,1);
        if(u<=0){m.scale.setScalar(1e-4);m.position.set(0,0,-.5);continue;}
        const r1=rnd(i+3),r2=rnd(i+23),side=i%2?-1:1,sx=side*(.8+.5*r1),sy0=2.9+.8*r2,sz=.55+.15*r1,drift=(r2-.5)*1.9;
        if(u<.32){const v=ss(0,.32,u);m.position.set(lerp(sx,0,v),lerp(sy0,4.1,v)+.35*Math.sin(v*Math.PI),lerp(sz,.16,v));}
        else if(u<.62){const v=ss(.32,.62,u);m.position.set(0,lerp(4.1,5.05,v),lerp(.16,0,v));}
        else{const v=ss(.62,1,u);m.position.set(lerp(0,drift,v),lerp(5.05,6.15,v),lerp(0,.15,v));}
        m.scale.setScalar(Math.max(1e-4,pop(t,start,.18)*(1-ss(.86,1,u))*(.85+.3*r1)));m.rotation.z=.12*Math.sin(t*4+i*1.7);
      }
      const labels=t>=lungsW?[{text:'LUNGS',x:0,y:3.6,z:1.05,at:lungsW,dx:0,dy:-210}]:[];
      return {cam,labels};
    },
    9:(t,beat,p,W)=>{
      const brW=W('breathe'),moreW=W('more');
      show(root,room.root,dude.root,...blobs.map(b=>b.root),cloudG);
      const cam={cx:lerp(-.12,.12,p),cy:lerp(2.98,2.84,p),width:6.4-.12*Math.sin(p*Math.PI),yaw:lerp(-8,8,ss(0,1,p)),pitch:lerp(2,-1.5,p)};
      dude.root.position.set(-1.4,0,0);dude.set({pose:'blow',squash:1+.025*Math.sin(t*7)});
      pile.forEach((q,i)=>{
        const b=blobs[i];
        if(i>1){
          const start=brW+(9-i)*.065,u=clamp((t-start)/.62,0,1);
          if(u<=0)put(b,q.x,q.y+.035*Math.sin(t*7+i*1.9),q.z,.82,1+.07*Math.sin(t*7.5+i*1.9),'grin');
          else put(b,q.x+.15*u,q.y+.15*u,q.z,.82*Math.max(1e-4,1-ss(0,.35,u)),1+.25*Math.sin(u*Math.PI),'scared');
          const m=clouds9[9-i];
          if(u<=0){m.scale.setScalar(1e-4);m.position.set(0,0,0);}
          else{
            const v=ss(.15,1,u),r=rnd(i+11),tx=2.1+(i%3)*.35,ty=4.35+(i%4)*.28;
            m.position.set(lerp(q.x,tx,v),lerp(q.y+.55,ty,v)+.4*Math.sin(v*Math.PI),lerp(q.z,.6,v));
            m.scale.setScalar(Math.max(1e-4,pop(t,start+.05,.2)*(1+.06*Math.sin(t*5+i))));m.rotation.z=.12*Math.sin(t*3+i*1.3);
          }
        }else put(b,q.x,q.y+.035*Math.sin(t*7+i*1.9),q.z,.82,1+.07*Math.sin(t*7.5+i*1.9),'grin');
      });
      return {cam,big:'8.4 KG',bigAt:moreW,labels:[]};
    },
    10:(t,beat,p,W)=>{
      const shrinkW=W('shrink'),waitW=W('wait');
      show(root,cave.root,...bubbles,...blobs.slice(0,7).map(b=>b.root));
      const cam={cx:lerp(-.12,.12,p),cy:lerp(3.3,3.12,p),width:lerp(5.2,6,ss(0,.95,p)),yaw:lerp(-9,8,ss(0,1,p)),pitch:lerp(2,-2,p)};
      const sh=ss(shrinkW,shrinkW+.7,t),k=lerp(1.0,.55,sh);
      hexPts.forEach((q,i)=>{
        const by=q[1]+.08*Math.sin(t*2.4+i*1.2);
        bubbles[i].position.set(q[0],by,0);bubbles[i].scale.setScalar(1+.04*Math.sin(t*3+i*1.3));
        let face='grin';if(sh>0.001)face='sleep';if(i===0&&t>=waitW)face='grin';
        let sq=1+.06*Math.sin(t*5+i*1.4);
        if(i===0&&t>=waitW)sq+=.12*Math.sin(clamp((t-waitW)/.28,0,1)*Math.PI);
        put(blobs[i],q[0],by-.65*k,.02,k,sq,face);
      });
      return {cam,labels:[]};
    },
    11:(t,beat,p,W)=>{
      show(root,room.root,dude.root,...blobs.map(b=>b.root));
      const cam={cx:lerp(-.2,-.12,ss(0,.7,p)),cy:lerp(3.05,2.98,ss(0,.7,p)),width:lerp(6.9,6.4,ss(0,.6,p))-.1*Math.sin(p*Math.PI),yaw:lerp(-11,-6,ss(0,.8,p)),pitch:lerp(3,2,ss(0,.8,p))};
      dude.root.position.set(-1.4,0,0);dude.set({pose:'stand',squash:1});
      pile.forEach((q,i)=>{
        const b=blobs[i],baseY=q.y+.035*Math.sin(i*1.9),baseWob=1+.07*Math.sin(i*1.9);
        const delay=.06+i*.03,dur=.32,land=delay+dur;
        if(p>=.8||p>=land+.15)put(b,q.x,baseY,q.z,.82,baseWob,'grin');
        else if(p<delay)put(b,q.x,baseY+3.2,q.z,.82,1.12,'grin');
        else if(p<land){const u=(p-delay)/dur;put(b,q.x,lerp(baseY+3.2,baseY,u*u),q.z,.82,lerp(1.12,1,u),'grin');}
        else{const after=clamp((p-land)/.15,0,1);put(b,q.x,baseY,q.z,.82,lerp(1,baseWob,after)-.32*Math.sin(after*Math.PI),'grin');}
      });
      return {cam,big:'10 KG',bigAt:beat.start,labels:[]};
    }
  };
  return {root,shots};
}
