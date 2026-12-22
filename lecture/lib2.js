// 2D drawing helpers. c = CanvasRenderingContext2D, page 1080x1920, y down
import {clamp,lerp,ss,pop,rnd,TAU} from './base.js'; export {clamp,lerp,ss,pop,rnd,TAU};
export function at(c,x,y,s,r,fn){if(s===0)return;c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,s);fn(c);c.restore()}
export function ink(c,o={}){if(o.fill){c.fillStyle=o.fill;c.fill()}if(o.stroke){c.strokeStyle=o.stroke;c.lineWidth=o.w||6;c.lineCap='round';c.lineJoin='round';c.stroke()}}
export function circ(c,x,y,r,o){c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);ink(c,o)}
export function oval(c,x,y,rx,ry,o,rot=0){c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,TAU);ink(c,o)}
export function box(c,x,y,w,h,r,o){c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);ink(c,o)}
export function poly(c,pts,o,closed=true){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));if(closed)c.closePath();ink(c,o)}
const PC={};
export function svg(c,d,o={}){const e=PC[d]||(PC[d]=(()=>{const n=document.createElementNS('http://www.w3.org/2000/svg','path');n.setAttribute('d',d);return{p:new Path2D(d),l:n.getTotalLength()}})());
  const u=o.u===undefined?1:clamp(o.u,0,1);if(o.fill){c.save();c.globalAlpha*=ss(.7,1,u);c.fillStyle=o.fill;c.fill(e.p);c.restore()}
  if(o.stroke&&u>0){c.save();c.strokeStyle=o.stroke;c.lineWidth=o.w||6;c.lineCap=c.lineJoin='round';if(u<1)c.setLineDash([e.l*u,e.l*2]);c.stroke(e.p);c.restore()}}
export function text(c,s,x,y,o={}){c.save();c.translate(x,y);if(o.rot)c.rotate(o.rot);c.font=`${o.weight||700} ${o.size||60}px ${o.font||'Arial'}`;c.textAlign=o.align||'center';c.textBaseline='middle';c.lineJoin='round';
  if(o.stroke){c.strokeStyle=o.stroke;c.lineWidth=o.sw||12;c.strokeText(s,0,0)}c.fillStyle=o.color||'#000';c.fillText(s,0,0);c.restore()}
export function arrow(c,x1,y1,x2,y2,o={}){const u=o.u===undefined?1:clamp(o.u,0,1);if(u<=0)return;const x=lerp(x1,x2,u),y=lerp(y1,y2,u),a=Math.atan2(y2-y1,x2-x1),h=o.head||36;c.beginPath();c.moveTo(x1,y1);c.lineTo(x,y);c.moveTo(x-h*Math.cos(a-.5),y-h*Math.sin(a-.5));c.lineTo(x,y);c.lineTo(x-h*Math.cos(a+.5),y-h*Math.sin(a+.5));ink(c,{stroke:o.color||'#000',w:o.w||10})}
export function cam(c,x,y,zoom,fn){c.save();c.translate(540,960);c.scale(zoom,zoom);c.translate(-x,-y);fn(c);c.restore()}
export function shadow(c,fn,o={}){c.save();c.shadowColor=o.color||'rgba(0,0,0,.35)';c.shadowBlur=o.blur??18;c.shadowOffsetX=o.x??8;c.shadowOffsetY=o.y??12;fn(c);c.restore()}
// flexed arm (shoulder left, elbow bottom right, fist top right), about 600x440 centred. ARM = closed outline, ARM_LINES = inner detail strokes
export const ARM='M-300,40 C-270,-30 -215,-50 -165,-52 C-120,-135 5,-150 72,-58 C84,-44 96,-48 101,-68 L112,-112 C72,-128 66,-196 108,-214 C130,-236 200,-234 220,-206 C246,-180 238,-134 208,-114 C246,-50 276,40 250,104 C226,160 130,176 40,160 C-50,192 -190,200 -300,176 Z';
export const ARM_LINES=['M-165,-52 C-150,-30 -140,-16 -118,-6','M72,-58 C66,-34 54,-20 34,-10','M112,-112 C140,-98 180,-98 208,-114','M116,-176 C136,-186 150,-182 152,-164 M152,-190 C172,-196 186,-190 186,-172 M186,-196 C206,-198 220,-188 218,-170','M-60,118 C10,136 90,132 150,104'];
