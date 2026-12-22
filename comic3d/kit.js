import {THREE,mat,box,soft,ball,cyl,pill,ring,tube,onPath,card,words,group,show,clamp,lerp,ss,pop,rnd,TAU} from './lib3.js';

const INK='#15110f';
const inkShape=(x,fill,lw=16)=>{x.fillStyle=fill;x.fill();if(lw){x.lineWidth=lw;x.strokeStyle=INK;x.lineJoin='round';x.lineCap='round';x.stroke();}};

function drawMan(x,W,H,pose){
  const cx=W/2,blow=pose==='blow',shock=pose==='shock',shrug=pose==='shrug';
  const shx=cx+(blow?26:0),hipx=cx+(blow?10:0),hx=cx+(blow?36:0),hy=shock?162:172;
  const limb=(pts)=>{x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)x.lineTo(pts[i][0],pts[i][1]);x.lineCap='round';x.lineJoin='round';
    x.strokeStyle=INK;x.lineWidth=40;x.stroke();x.strokeStyle='#ffd9b5';x.lineWidth=24;x.stroke();
    const e=pts[pts.length-1];x.beginPath();x.arc(e[0],e[1],20,0,TAU);inkShape(x,'#ffd9b5',14);};
  if(shock){limb([[shx-68,320],[cx-128,250],[cx-150,150]]);limb([[shx+68,320],[cx+128,250],[cx+150,150]]);}
  else if(blow){limb([[shx-68,320],[cx-128,400],[cx-96,512]]);limb([[shx+68,320],[cx+150,390],[cx+128,502]]);}
  else if(shrug){limb([[shx-68,305],[cx-130,362],[cx-178,336]]);limb([[shx+68,305],[cx+130,362],[cx+178,336]]);}
  else{limb([[shx-68,315],[cx-104,420],[cx-94,530]]);limb([[shx+68,315],[cx+108,425],[cx+100,530]]);}
  [cx-72,cx+8].forEach(lx=>{x.beginPath();x.roundRect(lx,516,62,236,26);inkShape(x,'#2f8f8a');});
  [[cx-44,760],[cx+42,760]].forEach(([sx,sy])=>{x.beginPath();x.ellipse(sx,sy,40,23,0,0,TAU);inkShape(x,'#3b2a2e');});
  x.beginPath();x.moveTo(shx-70,302);x.bezierCurveTo(shx-98,380,hipx-94,470,hipx-78,542);x.lineTo(hipx+78,542);
  x.bezierCurveTo(hipx+104,470,(pose==='stand'?hipx+122:hipx+94),395,shx+70,302);x.closePath();inkShape(x,'#f28c28');
  x.beginPath();x.moveTo(hx-26,304);x.lineTo(hx,338);x.lineTo(hx+26,304);x.closePath();inkShape(x,'#ffd9b5',12);
  if(pose==='stand'||blow){x.beginPath();x.arc(hipx+(blow?18:38),466,5,0,TAU);x.fillStyle=INK;x.fill();}
  const hr=shock?74:80;
  x.beginPath();x.arc(hx,hy,hr,0,TAU);inkShape(x,'#ffd9b5');
  if(blow){[[hx-54,hy+40],[hx+54,hy+40]].forEach(([px,py])=>{x.beginPath();x.arc(px,py,30,0,TAU);inkShape(x,'#ffd9b5',14);});}
  x.beginPath();x.arc(hx,hy,hr-2,Math.PI*1.2,Math.PI*1.8);x.closePath();inkShape(x,'#4a2a38',14);
  const eyeY=hy+(shock?-4:-2);
  const eye=(dx,ry,rx,py,pr)=>{x.beginPath();x.ellipse(hx+dx,eyeY,rx,ry,0,0,TAU);inkShape(x,'#fff',12);
    x.beginPath();x.arc(hx+dx+(blow?4:0),eyeY+py,pr,0,TAU);x.fillStyle=INK;x.fill();};
  [-28,28].forEach(dx=>{
    if(shock)eye(dx,32,26,4,8);
    else if(blow)eye(dx,15,23,2,6);
    else if(shrug)eye(dx,26,23,2,8);
    else{eye(dx,22,23,9,7);
      x.save();x.beginPath();x.ellipse(hx+dx,eyeY,23,22,0,0,TAU);x.clip();x.fillStyle='#ffd9b5';x.fillRect(hx+dx-25,eyeY-25,50,24);x.restore();
      x.beginPath();x.moveTo(hx+dx-22,eyeY-1);x.lineTo(hx+dx+22,eyeY-1);x.lineWidth=12;x.strokeStyle=INK;x.stroke();}
    x.beginPath();
    if(shock){x.moveTo(hx+dx-18,eyeY-48);x.lineTo(hx+dx+18,eyeY-52);}
    else if(shrug){x.moveTo(hx+dx-18,eyeY-44);x.lineTo(hx+dx+18,eyeY-58);}
    else if(blow){x.moveTo(hx+dx-20,eyeY-38);x.lineTo(hx+dx+20,eyeY-34);}
    else{x.moveTo(hx+dx-20,eyeY-40);x.lineTo(hx+dx+18,eyeY-40);}
    x.lineWidth=12;x.strokeStyle=INK;x.lineCap='round';x.stroke();
  });
  x.lineCap='round';
  if(shock){
    x.beginPath();x.ellipse(hx,hy+56,26,34,0,0,TAU);inkShape(x,'#4a1c24',15);
    x.save();x.beginPath();x.ellipse(hx,hy+56,26,34,0,0,TAU);x.clip();x.fillStyle='#fff';x.fillRect(hx-20,hy+22,40,16);x.restore();
    x.beginPath();x.ellipse(hx,hy+56,26,34,0,0,TAU);x.lineWidth=15;x.strokeStyle=INK;x.stroke();
  }else if(blow){
    x.beginPath();x.arc(hx+12,hy+46,13,0,TAU);inkShape(x,'#4a1c24',14);
  }else if(shrug){
    x.beginPath();x.moveTo(hx-26,hy+48);x.quadraticCurveTo(hx-4,hy+64,hx+8,hy+46);x.quadraticCurveTo(hx+18,hy+34,hx+30,hy+46);
    x.lineWidth=14;x.strokeStyle=INK;x.stroke();
  }else{
    x.beginPath();x.moveTo(hx-26,hy+48);x.lineTo(hx+26,hy+48);x.lineWidth=14;x.strokeStyle=INK;x.stroke();
  }
}

export function buildDude(){
  const root=group(),w=2.5,h=5,cards={};
  ['stand','shock','blow','shrug'].forEach(p=>{cards[p]=card(w,h,(x,W,H)=>drawMan(x,W,H,p),{x:0,y:h/2,z:0});root.add(cards[p]);});
  show(root,cards.stand);
  function set(o={}){
    const p=cards[o.pose]?o.pose:'stand';show(root,cards[p]);
    const s=Math.max(o.squash??1,.02);root.scale.set(1/Math.sqrt(s),s,1);
  }
  return {root,set};
}

function drawBlob(x,W,H,face){
  const cx=W/2;
  [cx-36,cx+6].forEach(lx=>{x.beginPath();x.roundRect(lx,164,30,36,13);inkShape(x,'#ffb52e');});
  x.beginPath();x.moveTo(cx,26);
  x.bezierCurveTo(cx+62,26,cx+104,66,cx+106,112);x.bezierCurveTo(cx+108,158,cx+56,178,cx,178);
  x.bezierCurveTo(cx-56,178,cx-108,158,cx-106,112);x.bezierCurveTo(cx-104,66,cx-62,26,cx,26);
  x.closePath();inkShape(x,'#ffd23f');
  [[cx-104,112,-1],[cx+104,112,1]].forEach(([ax,ay,s])=>{x.beginPath();x.ellipse(ax+s*10,ay+10,24,16,s*.5,0,TAU);inkShape(x,'#ffd23f',14);});
  [[cx-68,116],[cx+68,116]].forEach(([bx,by])=>{x.beginPath();x.ellipse(bx,by,15,9,0,0,TAU);x.fillStyle='#ff9a5a';x.fill();});
  const eL=cx-34,eR=cx+34,ey=86;
  if(face==='sleep'){
    [eL,eR].forEach(ex=>{x.beginPath();x.arc(ex,ey,22,.15*Math.PI,.85*Math.PI);x.lineWidth=13;x.strokeStyle=INK;x.lineCap='round';x.stroke();});
  }else{
    const big=face==='scared';
    [eL,eR].forEach(ex=>{
      x.beginPath();x.ellipse(ex,ey,big?24:22,big?30:27,0,0,TAU);inkShape(x,'#fff',12);
      x.beginPath();x.arc(ex+(big?0:(ex<cx?-4:4)),ey+(big?2:3),big?6:10,0,TAU);x.fillStyle=INK;x.fill();
      if(!big){x.beginPath();x.arc(ex-7,ey-6,4,0,TAU);x.fillStyle='#fff';x.fill();}
    });
  }
  if(face==='grin'){
    const m=()=>{x.beginPath();x.moveTo(cx-46,118);x.quadraticCurveTo(cx,174,cx+46,118);x.closePath();};
    m();x.fillStyle='#5a241e';x.fill();
    x.save();x.clip();x.fillStyle='#fff';x.fillRect(cx-46,112,92,18);
    x.fillStyle='#ff6b6b';x.beginPath();x.ellipse(cx,158,26,14,0,0,TAU);x.fill();x.restore();
    m();x.lineWidth=15;x.strokeStyle=INK;x.lineJoin='round';x.stroke();
  }else if(face==='scared'){
    x.beginPath();x.ellipse(cx,138,18,23,0,0,TAU);inkShape(x,'#5a241e',13);
    x.beginPath();x.moveTo(cx+82,44);x.quadraticCurveTo(cx+102,72,cx+82,86);x.quadraticCurveTo(cx+62,72,cx+82,44);x.closePath();inkShape(x,'#8fe3ff',10);
  }else{
    x.beginPath();x.moveTo(cx-24,132);x.quadraticCurveTo(cx,150,cx+24,132);x.lineWidth=13;x.strokeStyle=INK;x.lineCap='round';x.stroke();
  }
}

export function buildBlob(){
  const root=group(),cards={};
  ['grin','scared','sleep'].forEach(f=>{cards[f]=card(1.75,1.3,(x,W,H)=>drawBlob(x,W,H,f),{x:0,y:.65,z:0});root.add(cards[f]);});
  show(root,cards.grin);
  function set(o={}){
    const f=cards[o.face]?o.face:'grin';show(root,cards[f]);
    const s=Math.max(o.squash??1,.02);root.scale.set(1/Math.sqrt(s),s,1);
  }
  return {root,set};
}

export function buildRoom(){
  const root=group();
  const mPlum=mat(0x6b3f7a),mWood=mat(0x9a5f34),mOrange=mat(0xf28c28),mOrD=mat(0xc96a1c),mOrL=mat(0xffab4d);
  const mCream=mat(0xfff1d6),mDark=mat(0x3a2a2a),mTeal=mat(0x2f8f8a),mFrame=mat(0x7a4a2a);
  root.add(box(14,12,.4,mPlum,0,6,-4.2));
  const wall=card(14,12,(x,W,H)=>{
    x.fillStyle='#6b3f7a';x.fillRect(0,0,W,H);
    for(let i=0;i<24;i++){const y=(i+.5)*H/24,a=rnd(i)*W*.2,b=rnd(i+50)*W*.2;
      x.strokeStyle=i%2?'rgba(146,90,168,.35)':'rgba(72,38,90,.34)';x.lineWidth=16+(i%4)*7;x.lineCap='round';
      x.beginPath();x.moveTo(-a,y+(rnd(i+9)-.5)*22);
      x.bezierCurveTo(W*.3,y+(rnd(i+3)-.5)*44,W*.6,y+(rnd(i+7)-.5)*44,W+b,y+(rnd(i+11)-.5)*22);x.stroke();}
  },{x:0,y:6,z:-3.98,ppu:70});root.add(wall);
  root.add(box(14,.3,10,mWood,0,-.15,1));
  const floor=card(14,10,(x,W,H)=>{
    x.fillStyle='#a8683a';x.fillRect(0,0,W,H);
    const n=9;
    for(let i=0;i<n;i++){const y=i*H/n;x.strokeStyle='#6e3f22';x.lineWidth=4;x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();
      for(let k=0;k<3;k++){const sy=y+(k+.7)*H/n/3,sx=(i*173+k*311)%W;
        x.strokeStyle='rgba(116,62,28,.4)';x.lineWidth=3;x.beginPath();x.moveTo(sx,sy);x.lineTo(sx+W*.22*((i+k)%3+1),sy+(k-1)*4);x.stroke();}
      const seam=((i*.37+(i%2)*.4)%1)*W;x.strokeStyle='#6e3f22';x.lineWidth=4;x.beginPath();x.moveTo(seam,y);x.lineTo(seam,y+H/n);x.stroke();}
  },{x:0,y:.012,z:1,ppu:56});floor.rotation.x=-Math.PI/2;root.add(floor);
  // sofa
  const sx=-2.7,sz=-1.3;
  root.add(soft(4.2,1.05,1.7,.32,mOrange,sx,.78,sz),soft(1.72,.34,1.45,.14,mOrL,sx-.92,1.4,sz+.08),soft(1.72,.34,1.45,.14,mOrL,sx+.92,1.4,sz+.08));
  const back=soft(4.2,1.9,.55,.24,mOrange,sx,1.98,sz-.92);back.rotation.x=-.08;root.add(back);
  root.add(soft(.72,1.55,1.85,.3,mOrD,sx-2.1,1.05,sz),soft(.72,1.55,1.85,.3,mOrD,sx+2.1,1.05,sz));
  [[-1.75,-.55],[1.75,-.55],[-1.75,.55],[1.75,.55]].forEach(([dx,dz])=>root.add(box(.24,.24,.24,mDark,sx+dx,.12,sz+dz)));
  const pil1=soft(.9,.7,.32,.16,mTeal,sx-1.05,1.9,sz-.32);pil1.rotation.z=.25;root.add(pil1);
  const pil2=soft(.8,.65,.3,.15,mCream,sx+1.15,1.92,sz-.28);pil2.rotation.z=-.3;root.add(pil2);
  // window
  const wx=3.7,wy=5.7;
  root.add(box(3.6,4.2,.18,mFrame,wx,wy,-3.9));
  const sky=card(3.1,3.7,(x,W,H)=>{
    const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ffdf5e');g.addColorStop(1,'#ffb13d');x.fillStyle=g;x.fillRect(0,0,W,H);
    x.fillStyle='#fff3b0';x.beginPath();x.arc(W*.68,H*.3,W*.13,0,TAU);x.fill();
    x.fillStyle='rgba(255,247,220,.85)';
    [[.28,.34,28],[.4,.37,22],[.55,.62,24],[.5,.65,18]].forEach(([px,py,r])=>{x.beginPath();x.ellipse(W*px,H*py,r*1.7,r,0,0,TAU);x.fill();});
    x.fillStyle='#2f8f8a';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.82);x.quadraticCurveTo(W*.4,H*.66,W,H*.86);x.lineTo(W,H);x.closePath();x.fill();
  },{x:wx,y:wy,z:-3.78,ppu:90});root.add(sky);
  root.add(box(.16,3.7,.12,mFrame,wx,wy,-3.7),box(3.1,.16,.12,mFrame,wx,wy,-3.7),box(4.0,.22,.5,mFrame,wx,3.5,-3.65));
  // picture frames
  root.add(box(1.5,1.9,.12,mFrame,-4.8,6.1,-3.95));
  root.add(card(1.28,1.68,(x,W,H)=>{
    x.fillStyle='#f6c56a';x.fillRect(0,0,W,H);
    x.fillStyle='#f28c28';x.beginPath();x.arc(W*.66,H*.3,W*.13,0,TAU);x.fill();
    x.fillStyle='#6b3f7a';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.68);x.quadraticCurveTo(W*.35,H*.48,W*.65,H*.7);x.quadraticCurveTo(W*.85,H*.58,W,H*.72);x.lineTo(W,H);x.closePath();x.fill();
    x.fillStyle='#2f8f8a';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.84);x.quadraticCurveTo(W*.45,H*.72,W,H*.9);x.lineTo(W,H);x.closePath();x.fill();
  },{x:-4.8,y:6.1,z:-3.86,ppu:110}));
  root.add(box(1.2,1.5,.12,mFrame,-2.85,6.75,-3.95));
  root.add(card(.98,1.28,(x,W,H)=>{
    x.fillStyle='#2f8f8a';x.fillRect(0,0,W,H);
    x.beginPath();x.arc(W*.5,H*.42,W*.24,0,TAU);inkShape(x,'#ffd9b5',14);
    x.beginPath();x.arc(W*.5,H*.44,W*.24,Math.PI*1.05,Math.PI*1.95);x.closePath();inkShape(x,'#f28c28',12);
    x.beginPath();x.moveTo(W*.24,H);x.quadraticCurveTo(W*.5,H*.62,W*.76,H);x.closePath();inkShape(x,'#6b3f7a',14);
  },{x:-2.85,y:6.75,z:-3.86,ppu:120}));
  root.add(box(1.1,1.05,.12,mFrame,.75,6.45,-3.95));
  root.add(card(.88,.83,(x,W,H)=>{
    x.fillStyle='#fff1d6';x.fillRect(0,0,W,H);
    for(let i=0;i<7;i++){x.strokeStyle=['#f28c28','#6b3f7a','#2f8f8a'][i%3];x.lineWidth=12;x.lineCap='round';
      x.beginPath();x.moveTo(W*.12,H*(.18+i*.1));x.quadraticCurveTo(W*.5,H*(.1+i*.12),W*.88,H*(.22+i*.08));x.stroke();}
  },{x:.75,y:6.45,z:-3.86,ppu:120}));
  // round rug
  root.add(cyl(2.08,2.08,.04,mTeal,.5,.02,1.6));
  const rug=card(4.2,4.2,(x,W,H)=>{
    const cx=W/2;x.save();x.beginPath();x.arc(cx,cx,W*.48,0,TAU);x.clip();
    x.fillStyle='#fff1d6';x.fillRect(0,0,W,H);
    const cols=['#2f8f8a','#f28c28','#6b3f7a','#fff1d6'];
    [.46,.38,.3,.22,.13].forEach((r,i)=>{x.beginPath();x.arc(cx,cx,W*r,0,TAU);x.fillStyle=cols[i%4];x.fill();});
    for(let i=0;i<18;i++){const a=rnd(i)*TAU;x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=8;
      x.beginPath();x.moveTo(cx+Math.cos(a)*W*.1,cx+Math.sin(a)*W*.1);x.lineTo(cx+Math.cos(a)*W*.45,cx+Math.sin(a)*W*.45);x.stroke();}
    x.restore();
  },{x:.5,y:.05,z:1.6,ppu:80});rug.rotation.x=-Math.PI/2;root.add(rug);
  // floor lamp
  root.add(cyl(.5,.58,.14,mDark,5.3,.07,-2.0),cyl(.06,.06,3.9,mDark,5.3,2.05,-2.0));
  root.add(cyl(.42,.88,.95,mat(0xffe2a0,{glow:0xffc04d,glowI:.35}),5.3,4.35,-2.0));
  root.add(ball(.2,mat(0xfff2b0,{glow:0xffee88,glowI:1}),5.3,3.98,-2.0));

  // messy clutter
  const b1=box(1.0,.08,.72,mPlum,-3.0,.05,.75);b1.rotation.y=.2;root.add(b1);
  const b2=box(.9,.08,.66,mOrange,-2.95,.13,.72);b2.rotation.y=-.15;root.add(b2,cyl(.2,.16,.3,mCream,-.2,.16,2.6));
  return {root};
}

export function buildCave(){
  const root=group();
  const plum=mat(0x6b3f7a),pl2=mat(0x4f2c5e),crim=mat(0xa3263a),cr2=mat(0x7d1c2e),cr3=mat(0xc23a44);
  for(let j=0;j<4;j++)for(let i=-2;i<=2;i++){
    const x=i*1.55+((j%2)?.6:-.3),z=-.3-j*1.75;
    const k=ball((i+2+j)%3===0?1.15:1.4,j%2?crim:cr3,x,.12,z);
    k.scale.set(1.35,.24,1.15);root.add(k);
  }
  for(let i=0;i<14;i++){
    const a=-.12*Math.PI+(i/13)*1.24*Math.PI;
    const z=-2.0-(i%4)*1.15,R=3.15+(i%3)*.32;
    const x=Math.cos(a)*R,y=Math.max(1.1,3.15+Math.sin(a)*R*.95);
    const m=i%3===0?plum:(i%3===1?crim:pl2);
    const k=ball(1.45+(i%3)*.3,m,x,y,z);
    if(i%5===0)k.scale.set(1.15,.85,1.1);
    root.add(k);
  }
  root.add(ball(1.9,pl2,0,2.0,-6.2),ball(1.7,crim,2.6,5.2,-5.6),ball(1.6,cr2,-2.9,5.0,-5.2),ball(1.5,plum,0,5.9,-4.4));
  return {root};
}

function drawFlame(x,W,H,a,b,c){
  const F=(col,sx,sy)=>{const cx=W/2,base=H*.97;
    x.beginPath();x.moveTo(cx-sx*.3*W,base);
    x.bezierCurveTo(cx-sx*.52*W,base-H*sy*.32,cx-sx*.18*W,base-H*sy*.55,cx-sx*.06*W,base-H*sy*.86);
    x.bezierCurveTo(cx+sx*.04*W,base-H*sy*.66,cx+sx*.3*W,base-H*sy*.6,cx+sx*.26*W,base-H*sy*.34);
    x.bezierCurveTo(cx+sx*.24*W,base-H*sy*.16,cx+sx*.16*W,base-H*sy*.05,cx+sx*.26*W,base);
    x.closePath();x.fillStyle=col;x.fill();};
  F(a,.45,1);F(b,.34,.76);F(c,.22,.53);
  [[.28,.2],[.68,.28],[.5,.13]].forEach(([px,py],i)=>{x.beginPath();x.ellipse(W*px,H*py,7-i,11-i,0,0,TAU);x.fillStyle=c;x.fill();});
}

export function buildFurnace(){
  const root=group();
  const red=mat(0xd92b2b),dark=mat(0x9e1c24),teal=mat(0x2f8f8a),rim=mat(0xf2a63b),hole=mat(0x2a1218);
  root.add(
    soft(2.7,.36,1.9,.14,dark,0,.18,0),
    cyl(.98,.98,.24,teal,-.65,.42,0),
    ball(.92,red,-.62,.95,0),
    pill(.76,1.05,red,-.65,1.55,0),
    ball(1.32,red,.25,1.95,0),
    pill(.5,.75,red,-.98,2.72,0),
    ball(.72,red,-.96,3.34,0)
  );
  const door=cyl(.63,.63,.16,hole,.25,1.95,1.25);door.rotation.x=Math.PI/2;root.add(door);
  root.add(ring(.68,.12,rim,.25,1.95,1.34));
  for(let i=0;i<6;i++){const a=i/6*TAU;root.add(ball(.07,dark,.25+Math.cos(a)*.68,1.95+Math.sin(a)*.68,1.36));}
  const pal=[['#ff5a1a','#ff8a22','#ffc23d'],['#ff8a22','#ffb52e','#ffe27a'],['#ffb52e','#ffe27a','#fff6c8']];
  const bases=[1,.78,.56],pivots=[];
  pal.forEach((p,i)=>{
    const fl=card(.95,1.0,(x,W,H)=>drawFlame(x,W,H,p[0],p[1],p[2]),{x:0,y:.5,z:0});
    const g=group(fl);g.position.set(.25,1.36,1.37+i*.035);root.add(g);pivots.push(g);
  });
  function set(o={}){
    const burn=clamp(o.burn??1,0,1),t=o.t||0;
    hole.emissive.setHex(0xff5a1a);hole.emissiveIntensity=.65*burn;
    pivots.forEach((g,i)=>{
      const w=.88+.12*Math.sin(t*12+i*2.3);
      g.visible=burn>.02;
      g.scale.set(bases[i]*(.35+.65*burn),bases[i]*(.2+.8*burn)*w,1);
      g.children[0].material.opacity=clamp(burn*(.8+.2*w));
    });
  }
  return {root,set};
}
