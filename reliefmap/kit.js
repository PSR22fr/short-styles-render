import {THREE,clamp,lerp,ss,rnd,TAU,mat,box,soft,tube,onPath,card,words,group} from './lib3.js';

export const RIVER=[[-2.6,3.4,.5],[-1.6,1.8,.6],[.4,1.6,.6],[2.4,1,.7]];
export const ROUTE=[[2.8,.4,.8],[1.8,-1.4,.7],[.4,-2.8,.6],[0,-4.4,.6]];
const P={fat:[-3,4.5],muscle:[3.2,1],lungs:[0,-4.6]};

const h2=(i,j)=>rnd(Math.imul(i|0,374761393)+Math.imul(j|0,668265263));
function vn(x,y){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,u=ss(0,1,fx),v=ss(0,1,fy),a=h2(ix,iy),b=h2(ix+1,iy),c=h2(ix,iy+1),d=h2(ix+1,iy+1);return lerp(lerp(a,b,u),lerp(c,d,u),v)}
function fbm(x,y){return (vn(x,y)+.5*vn(x*2+5.3,y*2+1.7)+.25*vn(x*4+9.1,y*4+3.2))/1.75}
const mix=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u),lerp(a[2],b[2],u)];
const SRGB=Array.from({length:256},(_,i)=>{const c=i/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)});
const S=c=>SRGB[clamp(Math.round(c),0,255)];
function distPath(x,y,pts){let m=9;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1),d=Math.hypot(x-(a[0]+dx*t),y-(a[1]+dy*t));if(d<m)m=d}return m}
function rr(p,x,y,w,h,r){p.moveTo(x+r,y);p.arcTo(x+w,y,x+w,y+h,r);p.arcTo(x+w,y+h,x,y+h,r);p.arcTo(x,y+h,x,y,r);p.arcTo(x,y,x+w,y,r);p.closePath()}

export function buildMap(){
  const root=group();
  const desk=card(60,60,(x,W,H)=>{
    const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#1257c4');g.addColorStop(.55,'#0a3f9e');g.addColorStop(1,'#07307a');
    x.fillStyle=g;x.fillRect(0,0,W,H);
    for(let i=0;i<=W;i+=32){const maj=i%160===0;x.strokeStyle=maj?'rgba(255,255,255,.24)':'rgba(255,255,255,.10)';x.lineWidth=maj?2.4:1.2;x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.moveTo(0,i);x.lineTo(W,i);x.stroke()}
  },{ppu:16});
  desk.position.z=-.6;root.add(desk);

  root.add(soft(13.5,17.5,.35,.14,mat(0xf2ecdd,{rough:.85}),0,0,-.175));

  const geo=new THREE.PlaneGeometry(13,17,130,170),pos=geo.attributes.position,N=pos.count,col=new Float32Array(N*3);
  for(let i=0;i<N;i++){
    const x=pos.getX(i),y=pos.getY(i);
    const n1=fbm(x*.32+2.3,y*.32-1.1);
    const d=Math.hypot(x/6.0,(y-.15)/7.85)+(n1-.5)*.26;
    let land=1-ss(.88,1.05,d);
    const bay=1-ss(1.25,1.7,Math.hypot(x,y+4.6));
    land*=1-bay;
    const hn=fbm(x*.65+7.2,y*.65+3.4);
    let h=land*(.12+.68*hn);
    h+=land*.14*Math.exp(-((x+3)**2+(y-4.5)**2)/3.2);
    h*=.4+.6*ss(.1,.55,distPath(x,y,RIVER));
    h=clamp(h,0,.8);
    pos.setZ(i,h);
    const shore=1-ss(.45,1.0,d);
    let sea=mix([8,54,74],[30,132,146],clamp(shore,0,1));
    if(bay>0)sea=mix(sea,[34,150,158],bay);
    let c=sea;
    if(land>0){
      const wf=Math.exp(-((x+3)**2+(y-4.5)**2)/9),wm=Math.exp(-((x-3.2)**2+(y-1)**2)/9),wl=Math.exp(-((x)**2+(y+4.6)**2)/8),wb=.32;
      const ws=wf+wm+wl+wb,base=[154,170,116],fat=[226,178,58],mus=[198,72,54],lung=[232,138,160];
      let lc=[(base[0]*wb+fat[0]*wf+mus[0]*wm+lung[0]*wl)/ws,(base[1]*wb+fat[1]*wf+mus[1]*wm+lung[1]*wl)/ws,(base[2]*wb+fat[2]*wf+mus[2]*wm+lung[2]*wl)/ws];
      const sh=.78+.42*(h/.8);lc=[lc[0]*sh,lc[1]*sh,lc[2]*sh];
      c=mix(sea,lc,clamp(land,0,1));
    }
    col[i*3]=S(c[0]);col[i*3+1]=S(c[1]);col[i*3+2]=S(c[2]);
  }
  geo.setAttribute('color',new THREE.BufferAttribute(col,3));geo.computeVertexNormals();
  const rm=mat(0xffffff,{rough:.78});rm.vertexColors=true;rm.needsUpdate=true;
  const relief=new THREE.Mesh(geo,rm);relief.position.z=.015;relief.castShadow=relief.receiveShadow=true;root.add(relief);

  const rmesh=tube(RIVER,.13,mat(0xc1122f,{rough:.18,metal:.15,glow:0x5c0012,glowI:.35}));
  root.add(rmesh);const rgeo=rmesh.geometry;

  const dm=mat(0xffd83a,{rough:.4,glow:0xffb000,glowI:.5}),dashes=[];
  for(let i=0;i<26;i++){
    const u=(i+.5)/26,p=onPath(ROUTE,u),a=onPath(ROUTE,Math.max(0,u-.02)),b=onPath(ROUTE,Math.min(1,u+.02));
    const d=box(.34,.13,.09,dm,p.x,p.y,p.z);d.rotation.z=Math.atan2(b.y-a.y,b.x-a.x);root.add(d);dashes.push(d);
  }

  const lab=(s,w,x,y,z,c)=>{const m=words(s,w,.5,{color:c,bg:'rgba(255,253,242,.96)',r:22,weight:900});m.position.set(x,y,z);root.add(m);labs.push(m)};const labs=[];
  lab('FAT',1.45,-3,4.5,1.0,'#6b4600');
  lab('MUSCLE',1.95,3.2,1,1.0,'#7d1d12');
  lab('LUNGS',1.6,0,-4.6,.3,'#8a1f45');

  const set=(o={})=>{
    const rv=clamp(o.river??1,0,1),rt=clamp(o.route??1,0,1),tot=rgeo.index.count;
    labs.forEach(m=>m.visible=!!o.names);rgeo.setDrawRange(0,Math.floor(rv*tot/6+1e-6)*6);
    const n=Math.floor(rt*26+1e-6);
    for(let i=0;i<26;i++)dashes[i].visible=i<n;
  };
  return {root,set,P};
}

export function sticker(kind,size=2){
  const draw=(x,W,H)=>{
    const bw=Math.max(14,W*.045);
    const L=(x0,y0,x1,y1,stops)=>{const g=x.createLinearGradient(x0,y0,x1,y1);for(const [o,c] of stops)g.addColorStop(o,c);return g};
    const R=(cx,cy,r,stops)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);for(const [o,c] of stops)g.addColorStop(o,c);return g};
    const paths=[],add=fn=>{const p=new Path2D();fn(p);paths.push(p);return p};
    const circ=(cx,cy,r)=>{const p=new Path2D();p.arc(cx,cy,r,0,TAU);return p};
    const border=()=>{x.lineJoin='round';x.lineCap='round';for(const p of paths){x.strokeStyle='#fff';x.lineWidth=bw*2;x.stroke(p);x.fillStyle='#fff';x.fill(p)}};
    const fillP=(p,st)=>{x.fillStyle=st;x.fill(p)};
    const hl=(cx,cy,rx,ry,a=.5)=>{x.save();x.globalAlpha=a;x.fillStyle='#fff';x.beginPath();x.ellipse(cx,cy,rx,ry,-.5,0,TAU);x.fill();x.restore()};

    switch(kind){
      case 'fat':{
        const p=add(p=>{p.moveTo(.5*W,.17*H);p.bezierCurveTo(.7*W,.15*H,.87*W,.3*H,.85*W,.5*H);p.bezierCurveTo(.86*W,.72*H,.68*W,.86*H,.5*W,.85*H);p.bezierCurveTo(.31*W,.86*H,.13*W,.72*H,.15*W,.5*H);p.bezierCurveTo(.13*W,.31*H,.29*W,.16*H,.5*W,.17*H);p.closePath()});
        border();fillP(p,R(.4*W,.36*H,.5*W,[[0,'#fff7b8'],[.45,'#ffdf45'],[.8,'#f2b41c'],[1,'#d98e08']]));
        x.strokeStyle='rgba(160,100,0,.35)';x.lineWidth=W*.012;x.beginPath();x.arc(.66*W,.62*H,.11*W,.3,1.9);x.stroke();x.beginPath();x.arc(.34*W,.68*H,.07*W,.2,1.7);x.stroke();
        hl(.37*W,.32*H,.1*W,.05*W,.55);break;
      }
      case 'cell':{
        const c=add(p=>p.arc(.5*W,.5*H,.36*W,0,TAU));border();
        fillP(c,R(.38*W,.34*H,.55*W,[[0,'#f2fcff'],[.5,'#b4e4fa'],[.85,'#78c2ea'],[1,'#4d9fce']]));
        x.fillStyle=R(.63*W,.63*H,.13*W,[[0,'#b39af0'],[1,'#6a4bc0']]);x.beginPath();x.arc(.63*W,.63*H,.11*W,0,TAU);x.fill();x.strokeStyle='rgba(60,30,120,.5)';x.lineWidth=W*.008;x.stroke();
        const dp=new Path2D();dp.moveTo(.42*W,.25*H);dp.bezierCurveTo(.52*W,.38*H,.58*W,.46*H,.57*W,.53*H);dp.bezierCurveTo(.56*W,.62*H,.48*W,.66*H,.42*W,.66*H);dp.bezierCurveTo(.35*W,.66*H,.27*W,.62*H,.27*W,.53*H);dp.bezierCurveTo(.26*W,.46*H,.34*W,.38*H,.42*W,.25*H);dp.closePath();
        x.fillStyle=R(.4*W,.5*H,.2*W,[[0,'#fffbd0'],[.5,'#ffd83a'],[1,'#e09a08']]);x.fill(dp);x.strokeStyle='rgba(150,95,0,.45)';x.lineWidth=W*.009;x.stroke(dp);
        hl(.38*W,.48*H,.035*W,.02*W,.7);break;
      }
      case 'arm':{
        const skin=L(.2*W,.2*H,.7*W,.8*H,[[0,'#ffe2c4'],[.5,'#f4b88a'],[1,'#d98a58']]);
        const p1=new Path2D();p1.moveTo(.22*W,.66*H);p1.lineTo(.64*W,.66*H);p1.moveTo(.64*W,.66*H);p1.lineTo(.52*W,.27*H);
        const p2=circ(.41*W,.52*H,.16*W),p3=circ(.52*W,.17*H,.105*W);
        x.lineJoin='round';x.lineCap='round';x.strokeStyle='#fff';x.lineWidth=.25*W+bw*2;x.stroke(p1);
        x.fillStyle='#fff';x.strokeStyle='#fff';x.lineWidth=bw*2;x.fill(p2);x.stroke(p2);x.fill(p3);x.stroke(p3);
        x.strokeStyle=skin;x.lineWidth=.25*W;x.stroke(p1);x.fillStyle=skin;x.fill(p2);x.fill(p3);
        x.strokeStyle='rgba(150,70,30,.35)';x.lineWidth=W*.015;x.beginPath();x.moveTo(.36*W,.4*H);x.quadraticCurveTo(.45*W,.34*H,.55*W,.42*H);x.stroke();
        x.strokeStyle='rgba(150,70,30,.3)';x.beginPath();x.moveTo(.58*W,.58*H);x.lineTo(.62*W,.68*H);x.stroke();
        hl(.37*W,.46*H,.07*W,.035*W,.4);break;
      }
      case 'toilet':{
        const tank=add(p=>rr(p,.63*W,.22*H,.21*W,.54*H,.05*W));
        const ped=add(p=>rr(p,.34*W,.74*H,.2*W,.18*H,.04*W));
        const bowl=add(p=>{p.moveTo(.16*W,.56*H);p.lineTo(.64*W,.56*H);p.bezierCurveTo(.62*W,.74*H,.54*W,.86*H,.44*W,.86*H);p.bezierCurveTo(.34*W,.86*H,.26*W,.74*H,.16*W,.56*H);p.closePath()});
        const rim=add(p=>rr(p,.13*W,.5*H,.53*W,.1*H,.05*W));border();
        const porc=L(.2*W,.15*H,.7*W,.9*H,[[0,'#ffffff'],[.45,'#e9f0f6'],[.8,'#c9d7e3'],[1,'#aebfce']]);
        fillP(tank,porc);fillP(ped,porc);fillP(bowl,porc);fillP(rim,L(0,.5*H,0,.62*H,[[0,'#ffffff'],[1,'#dbe6ef']]));
        x.fillStyle='#8fb9d8';x.beginPath();x.ellipse(.4*W,.56*H,.16*W,.022*H,0,0,TAU);x.fill();
        x.strokeStyle='rgba(90,120,150,.5)';x.lineWidth=W*.008;x.beginPath();x.moveTo(.65*W,.36*H);x.lineTo(.82*W,.36*H);x.stroke();
        x.fillStyle='#b8c9d8';x.beginPath();x.arc(.735*W,.29*H,.02*W,0,TAU);x.fill();hl(.76*W,.3*H,.025*W,.01*W,.5);break;
      }
      case 'person':{
        const head=add(p=>{p.moveTo(.36*W,.23*H);p.bezierCurveTo(.45*W,.14*H,.63*W,.17*H,.67*W,.33*H);p.lineTo(.67*W,.38*H);p.lineTo(.75*W,.45*H);p.lineTo(.67*W,.48*H);p.lineTo(.68*W,.52*H);p.lineTo(.65*W,.55*H);p.bezierCurveTo(.67*W,.59*H,.64*W,.62*H,.6*W,.63*H);p.bezierCurveTo(.52*W,.66*H,.4*W,.62*H,.34*W,.52*H);p.bezierCurveTo(.31*W,.45*H,.32*W,.32*H,.36*W,.23*H);p.closePath()});
        const neck=add(p=>rr(p,.41*W,.56*H,.17*W,.22*H,.04*W));
        const sh=add(p=>{p.moveTo(.08*W,.95*H);p.bezierCurveTo(.1*W,.82*H,.25*W,.75*H,.42*W,.74*H);p.lineTo(.58*W,.74*H);p.bezierCurveTo(.75*W,.75*H,.9*W,.82*H,.92*W,.95*H);p.closePath()});
        border();
        const skin=R(.45*W,.42*H,.38*W,[[0,'#ffe6cc'],[.5,'#f6bf93'],[1,'#d9915f']]);
        fillP(sh,skin);fillP(neck,skin);fillP(head,skin);
        x.fillStyle=L(.3*W,.15*H,.5*W,.45*H,[[0,'#4a3426'],[1,'#241812']]);
        x.beginPath();x.moveTo(.34*W,.46*H);x.bezierCurveTo(.3*W,.28*H,.4*W,.17*H,.52*W,.17*H);x.bezierCurveTo(.61*W,.17*H,.67*W,.22*H,.67*W,.29*H);x.bezierCurveTo(.58*W,.26*H,.48*W,.28*H,.43*W,.34*H);x.bezierCurveTo(.39*W,.38*H,.37*W,.42*H,.34*W,.46*H);x.closePath();x.fill();
        x.fillStyle='#2a1c14';x.beginPath();x.arc(.58*W,.4*H,.018*W,0,TAU);x.fill();
        x.strokeStyle='#2a1c14';x.lineWidth=W*.014;x.lineCap='round';x.beginPath();x.moveTo(.53*W,.36*H);x.lineTo(.63*W,.35*H);x.stroke();
        x.fillStyle='#e8a878';x.beginPath();x.ellipse(.42*W,.44*H,.03*W,.05*H,0,0,TAU);x.fill();
        x.fillStyle='#5e1a1a';x.beginPath();x.ellipse(.63*W,.545*H,.033*W,.03*H,-.3,0,TAU);x.fill();
        x.fillStyle='#e86a7a';x.beginPath();x.ellipse(.618*W,.556*H,.018*W,.012*W,-.3,0,TAU);x.fill();
        x.fillStyle='#fff';x.beginPath();x.ellipse(.64*W,.532*H,.016*W,.006*H,-.3,0,TAU);x.fill();
        break;
      }
      case 'flame':{
        const outer=add(p=>{p.moveTo(.5*W,.08*H);p.bezierCurveTo(.6*W,.28*H,.82*W,.4*H,.78*W,.62*H);p.bezierCurveTo(.76*W,.82*H,.63*W,.93*H,.5*W,.93*H);p.bezierCurveTo(.37*W,.93*H,.24*W,.82*H,.22*W,.62*H);p.bezierCurveTo(.18*W,.44*H,.36*W,.34*H,.4*W,.2*H);p.bezierCurveTo(.43*W,.13*H,.47*W,.09*H,.5*W,.08*H);p.closePath()});
        border();fillP(outer,R(.5*W,.72*H,.62*W,[[0,'#fff6a0'],[.25,'#ffd23a'],[.55,'#ff8a1c'],[.8,'#ef4a14'],[1,'#c92a0c']]));
        const inner=new Path2D();inner.moveTo(.5*W,.34*H);inner.bezierCurveTo(.58*W,.46*H,.68*W,.54*H,.66*W,.68*H);inner.bezierCurveTo(.65*W,.8*H,.58*W,.86*H,.5*W,.86*H);inner.bezierCurveTo(.42*W,.86*H,.35*W,.8*H,.34*W,.68*H);inner.bezierCurveTo(.32*W,.56*H,.43*W,.46*H,.5*W,.34*H);inner.closePath();
        x.fillStyle=R(.5*W,.72*H,.22*W,[[0,'#ffffff'],[.5,'#fff3a0'],[1,'#ffc81c']]);x.fill(inner);break;
      }
      case 'o2':{
        const a=add(p=>p.arc(.34*W,.5*H,.23*W,0,TAU)),b=add(p=>p.arc(.66*W,.5*H,.23*W,0,TAU));border();
        fillP(a,R(.34*W,.36*H,.34*W,[[0,'#ff9a8a'],[.35,'#ee3a28'],[.78,'#c41c14'],[1,'#8a0b08']]));
        fillP(b,R(.66*W,.36*H,.34*W,[[0,'#ff9a8a'],[.35,'#ee3a28'],[.78,'#c41c14'],[1,'#8a0b08']]));
        hl(.29*W,.38*H,.06*W,.035*W,.6);hl(.61*W,.38*H,.06*W,.035*W,.6);break;
      }
      case 'water':{
        const drop=add(p=>{p.moveTo(.5*W,.08*H);p.bezierCurveTo(.6*W,.28*H,.8*W,.44*H,.79*W,.63*H);p.bezierCurveTo(.78*W,.82*H,.64*W,.92*H,.5*W,.92*H);p.bezierCurveTo(.36*W,.92*H,.22*W,.82*H,.21*W,.63*H);p.bezierCurveTo(.2*W,.44*H,.4*W,.28*H,.5*W,.08*H);p.closePath()});
        border();fillP(drop,R(.4*W,.4*H,.5*W,[[0,'#d4f7ff'],[.35,'#6cd0fa'],[.72,'#2494e0'],[1,'#0f5fae']]));
        x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=W*.028;x.lineCap='round';x.beginPath();x.arc(.44*W,.56*H,.17*W,Math.PI*.95,Math.PI*1.45);x.stroke();
        hl(.36*W,.66*H,.045*W,.03*W,.6);break;
      }
      case 'co2':{
        const r1=add(p=>p.arc(.25*W,.5*H,.17*W,0,TAU)),r2=add(p=>p.arc(.75*W,.5*H,.17*W,0,TAU)),c0=add(p=>p.arc(.5*W,.5*H,.2*W,0,TAU));border();
        fillP(r1,R(.25*W,.42*H,.25*W,[[0,'#ff9a8a'],[.4,'#ea3626'],[1,'#8a0b08']]));
        fillP(r2,R(.75*W,.42*H,.25*W,[[0,'#ff9a8a'],[.4,'#ea3626'],[1,'#8a0b08']]));
        fillP(c0,R(.46*W,.4*H,.3*W,[[0,'#7a7a7a'],[.4,'#333'],[.85,'#0d0d0d'],[1,'#000']]));
        hl(.2*W,.42*H,.045*W,.025*W,.55);hl(.7*W,.42*H,.045*W,.025*W,.55);hl(.44*W,.38*H,.055*W,.03*W,.5);break;
      }
      case 'lungs':{
        const tr=add(p=>rr(p,.465*W,.1*H,.07*W,.34*H,.035*W));
        const ll=add(p=>{p.moveTo(.47*W,.34*H);p.bezierCurveTo(.34*W,.3*H,.17*W,.42*H,.17*W,.62*H);p.bezierCurveTo(.17*W,.8*H,.28*W,.92*H,.4*W,.9*H);p.bezierCurveTo(.47*W,.88*H,.48*W,.76*H,.47*W,.64*H);p.closePath()});
        const rl=add(p=>{p.moveTo(.53*W,.34*H);p.bezierCurveTo(.66*W,.3*H,.83*W,.42*H,.83*W,.62*H);p.bezierCurveTo(.83*W,.8*H,.72*W,.92*H,.6*W,.9*H);p.bezierCurveTo(.53*W,.88*H,.52*W,.76*H,.53*W,.64*H);p.closePath()});
        border();
        fillP(ll,R(.35*W,.4*H,.55*W,[[0,'#ffe0e6'],[.4,'#ffa3b4'],[.8,'#f0728c'],[1,'#c94a68']]));
        fillP(rl,R(.65*W,.4*H,.55*W,[[0,'#ffe0e6'],[.4,'#ffa3b4'],[.8,'#f0728c'],[1,'#c94a68']]));
        fillP(tr,L(0,.1*H,0,.44*H,[[0,'#ffeef0'],[.5,'#ffd0d8'],[1,'#f5a3b3']]));
        x.strokeStyle='#e07a92';x.lineWidth=W*.03;x.lineCap='round';x.beginPath();x.moveTo(.5*W,.4*H);x.lineTo(.42*W,.52*H);x.moveTo(.5*W,.4*H);x.lineTo(.58*W,.52*H);x.stroke();
        x.strokeStyle='rgba(200,90,120,.55)';x.lineWidth=W*.012;x.beginPath();x.moveTo(.4*W,.54*H);x.lineTo(.32*W,.66*H);x.moveTo(.4*W,.54*H);x.lineTo(.42*W,.7*H);x.moveTo(.6*W,.54*H);x.lineTo(.68*W,.66*H);x.moveTo(.6*W,.54*H);x.lineTo(.58*W,.7*H);x.stroke();
        hl(.3*W,.44*H,.06*W,.035*W,.35);break;
      }
    }
  };
  const c=card(size,size,draw,{ppu:160});
  const sh=card(size*.86,size*.22,(x,W,H)=>{
    const g=x.createRadialGradient(0,0,0,0,0,W/2);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(.55,'rgba(0,0,0,.32)');g.addColorStop(1,'rgba(0,0,0,0)');
    x.save();x.translate(W/2,H/2);x.scale(1,H/W);x.fillStyle=g;x.beginPath();x.arc(0,0,W/2,0,TAU);x.fill();x.restore();
  },{ppu:64});
  sh.position.set(0,-size*.56,-size*.1);sh.material.depthWrite=false;sh.renderOrder=1;c.renderOrder=2;c.material.depthWrite=false;
  return group(sh,c);
}

export function stamp(str){
  const m=card(5,1.6,(x,W,H)=>{
    const pad=H*.1,red='#d81f26';
    x.strokeStyle=red;x.lineWidth=H*.11;x.beginPath();x.roundRect(pad,pad,W-2*pad,H-2*pad,H*.14);x.stroke();
    x.lineWidth=H*.025;x.beginPath();x.roundRect(pad*1.75,pad*1.75,W-3.5*pad,H-3.5*pad,H*.08);x.stroke();
    const s=String(str??'').toUpperCase();let fs=H*.44;
    x.font=`900 ${fs}px Arial`;const w=x.measureText(s).width;
    if(w>W*.78){fs*=W*.78/w;x.font=`900 ${fs}px Arial`}
    x.fillStyle=red;x.textAlign='center';x.textBaseline='middle';x.fillText(s,W/2,H/2+H*.02);
  },{ppu:160});
  m.rotation.z=-.1;m.material.depthWrite=false;m.renderOrder=5;
  return m;
}
