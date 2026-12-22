import * as THREE from 'three'; import {clamp,lerp,ss,pop,rnd,TAU} from './base.js'; export {THREE,clamp,lerp,ss,pop,rnd,TAU};
import CFG from './style.js';
const G=(()=>{const k=document.createElement('canvas');k.width=4;k.height=1;const x=k.getContext('2d');[110,175,235,255].forEach((v,i)=>{x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(i,0,1,1)});const t=new THREE.CanvasTexture(k);t.minFilter=t.magFilter=THREE.NearestFilter;return t})();
/** material in this film's look. o: {rough, metal, glow (emissive hex), glowI, opacity} */
export function mat(color,o={}){const e={color,transparent:(o.opacity??1)<1,opacity:o.opacity??1,depthWrite:(o.opacity??1)===1};if(o.glow!==undefined){e.emissive=o.glow;e.emissiveIntensity=(o.glowI??1)*(CFG.glowK??.3)}
  return CFG.toon?new THREE.MeshToonMaterial({...e,gradientMap:G}):new THREE.MeshStandardMaterial({...e,roughness:o.rough??.55,metalness:o.metal??0})}
const M=(g,m,x=0,y=0,z=0)=>{const k=new THREE.Mesh(g,typeof m==='number'?mat(m):m);k.position.set(x,y,z);k.castShadow=k.receiveShadow=!k.material.transparent;if(CFG.outline&&!k.material.transparent)outline(k,CFG.outline);return k};
export function outline(k,w=.04,color=0x15110f){k.geometry.computeBoundingSphere();const o=new THREE.Mesh(k.geometry,new THREE.MeshBasicMaterial({color,side:THREE.BackSide}));o.material.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position+normalize(position-vec3(0.)+normal*.6)*${w.toFixed(4)};`)};o.userData.isOutline=true;k.add(o);return k}
function rbox(w,h,d,r){const s=new THREE.Shape(),a=w/2-r,b=h/2-r;s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,Math.PI*1.5);s.absarc(a,-b,r,Math.PI*1.5,TAU);const g=new THREE.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*r),bevelEnabled:true,bevelSize:r*.0+.001,bevelThickness:r,bevelSegments:3,curveSegments:5});g.translate(0,0,-(d-2*r)/2);return g}
export const box=(w,h,d,m,x,y,z)=>M(new THREE.BoxGeometry(w,h,d),m,x,y,z), soft=(w,h,d,r,m,x,y,z)=>M(rbox(w,h,d,r),m,x,y,z);
export const ball=(r,m,x,y,z)=>M(new THREE.SphereGeometry(r,32,22),m,x,y,z), cyl=(r1,r2,h,m,x,y,z)=>M(new THREE.CylinderGeometry(r1,r2,h,36),m,x,y,z);
export const pill=(r,len,m,x,y,z)=>M(new THREE.CapsuleGeometry(r,len,8,20),m,x,y,z), ring=(R,r,m,x,y,z)=>M(new THREE.TorusGeometry(R,r,16,48),m,x,y,z);
/** tube through points [[x,y,z],..] */
export const tube=(pts,r,m)=>M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),80,r,16),m);
export const onPath=(pts,u)=>new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))).getPointAt(clamp(u,0,1));
/** flat picture: draw(ctx,W,H) paints once on a transparent canvas, ppu pixels per unit; unlit */
export function card(w,h,draw,o={}){const q=o.ppu||160,k=document.createElement('canvas');k.width=Math.round(w*q);k.height=Math.round(h*q);const x=k.getContext('2d');draw(x,k.width,k.height);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),o.lit?new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.9,side:2}):new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,side:2}));m.position.set(o.x||0,o.y||0,o.z||0);return m}
export const words=(s,w,h,o={})=>card(w,h,(x,W,H)=>{if(o.bg){x.fillStyle=o.bg;x.beginPath();x.roundRect(0,0,W,H,o.r??12);x.fill()}let z=H*.7;x.font=`${o.weight||900} ${z}px ${o.font||CFG.font||'Arial'}`;const n=x.measureText(s).width;if(n>W*.9)z*=W*.9/n;x.font=`${o.weight||900} ${z}px ${o.font||CFG.font||'Arial'}`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=o.color||'#fff';x.fillText(s,W/2,H/2+z*.04)},o);
export const group=(...k)=>{const g=new THREE.Group();if(k.length)g.add(...k);return g};
export const show=(root,...keep)=>{for(const k of root.children)k.visible=keep.includes(k)};
/** ready toilet, 3.3 high, origin at the floor, turned to show its shape; m = porcelain material or colour */
export function toilet3(m=0xf4f7fa,dark=0x5aa9d6){const g=group(),w=typeof m==='number'?mat(m,{rough:.22}):m,z=(k,s)=>{k.scale.z=s;return k};
  g.add(soft(1.05,.24,1.5,.08,w,0,.12,-.1),z(cyl(.5,.44,.85,w,0,.6,-.05),1.25));
  const b=z(new THREE.Mesh(new THREE.LatheGeometry([[.46,.95],[.66,1.05],[.86,1.3],[.95,1.6],[.96,1.78]].map(p=>new THREE.Vector2(...p)),40),w),1.3);b.material.side=2;b.castShadow=b.receiveShadow=true;g.add(b);
  const s=ring(.82,.13,w,0,1.84,0);s.rotation.x=Math.PI/2;s.scale.y=1.3;const h=z(cyl(.74,.74,.04,mat(dark,{rough:.1}),0,1.76,0),1.3);h.castShadow=false;const lid=z(cyl(.9,.9,.08,w,0,2.75,-.98),1.1);lid.rotation.x=Math.PI/2-.12;
  g.add(s,h,lid,soft(1.9,1.35,.6,.08,w,0,2.45,-1.45),soft(2.05,.16,.72,.06,w,0,3.2,-1.45),box(.34,.08,.1,0xb8c2cc,-.6,2.85,-1.1));g.rotation.set(.22,-.6,0);return group(g)}
/** one lung, about 2.6 high 1.5 wide, centred; side -1 = left of picture, 1 = right */
export function lung3(side=1,m=0xff8f9c){const g=new THREE.SphereGeometry(1,40,32),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=.62+.38*ss(1,-.7,y);x*=k;z*=k*.75;if(x<0)x*=.42+.2*Math.abs(y);x+=.16*(1-y*y)*(y<0?1:.4);p.setXYZ(i,x*.95*side,y*1.35-(y<-.5?(.35-Math.max(0,x)*.5)*(-y-.5)*-1:0),z)}
  if(side<0){const a=g.index.array;for(let i=0;i<a.length;i+=3){const q=a[i];a[i]=a[i+1];a[i+1]=q}}g.computeVertexNormals();return M(g,m)}
/** big X of two crossed bars, about 1.9 across */
export function cross3(m=0xe53026,s=1){const c=typeof m==='number'?mat(m,{glow:m,glowI:.6}):m,a=box(2.4*s,.26*s,.2*s,c),b=box(2.4*s,.26*s,.2*s,c);a.rotation.z=Math.PI/4;b.rotation.z=-Math.PI/4;b.position.z=.02;return group(a,b)}
