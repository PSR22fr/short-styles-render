// ink-wash storybook drawing kit for the fat-short
import {clamp,lerp,ss,pop,rnd,TAU,circ,oval,box,poly,ink,at,svg,shadow,ARM,ARM_LINES} from './lib2.js';
const P={sepia:'#C9A26B',ochre:'#B5651D',teal:'#3F6B69',crim:'#A3302B',cream:'#F1E3C2',ink:'#2a1a10',night:'#12262a',wood:'#7a4a26'};
const LW=9;
function mix(a,b,u){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*clamp(u,0,1)).toString(16).padStart(2,'0')).join('')}
function wash(c,path,base,tint,seed,blobs,lw=LW){
  c.beginPath();path(c);c.fillStyle=base;c.fill();
  c.save();c.clip();c.fillStyle=tint;
  const B=blobs||[[-48,-22,82,50,.28],[38,18,92,58,.22],[6,-8,62,40,.16]];
  B.forEach((b,i)=>{c.globalAlpha=b[4]??.25;c.beginPath();c.ellipse(b[0],b[1],b[2],b[3],rnd(seed+i*5)*3,0,TAU);c.fill()});
  c.restore();c.beginPath();path(c);c.strokeStyle=P.ink;c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.stroke();
}
function ell(c,x,y,rx,ry){c.ellipse(x,y,rx,ry,0,0,TAU)}

export function bg(c,t,id=0){
  const k=Math.abs(id|0)%3;
  const cols=[['#ecd5a8','#c9a26b','#8fa89b'],['#e6c89a','#b5651d','#6d8d86'],['#e9d7ae','#a9b6a0','#3f6b69']][k];
  const g=c.createLinearGradient(0,-300,0,2300);g.addColorStop(0,cols[0]);g.addColorStop(.55,cols[1]);g.addColorStop(1,cols[2]);
  c.fillStyle=g;c.fillRect(-300,-300,1700,2600);
  circ(c,820,420,140,{fill:'rgba(241,227,194,.55)'});
  for(let i=0;i<4;i++){const x=((rnd(i+k*9)*1500+t*14*(i%2?1:-1))%1500+1500)%1500-250;oval(c,x,240+i*70,180+i*30,36,{fill:'rgba(241,227,194,.28)'})}
  const hills=[[1280,'#3f6b69',.55,120],[1380,'#6d8d86',.6,90],[1500,'#b5651d',.65,70]];
  hills.forEach((h,i)=>{c.beginPath();c.moveTo(-300,h[0]);for(let x=-300;x<=1400;x+=100)c.quadraticCurveTo(x+50,h[0]-h[3]*(.5+rnd(x+i*7)),x+100,h[0]-20);c.lineTo(1400,2300);c.lineTo(-300,2300);c.closePath();c.globalAlpha=h[2];c.fillStyle=h[1];c.fill()});
  c.globalAlpha=1;
}
export function night(c,t=0){
  const g=c.createLinearGradient(0,-300,0,2300);g.addColorStop(0,'#0c1c20');g.addColorStop(.55,'#1f3c40');g.addColorStop(1,'#5c7770');
  c.fillStyle=g;c.fillRect(-300,-300,1700,2600);
  for(let i=0;i<60;i++){const a=.35+rnd(i+70)*.5;circ(c,(rnd(i)*1700-300)|0,(rnd(i+31)*1100-300)|0,2+rnd(i+4)*3,{fill:`rgba(241,227,194,${a})`})}
  oval(c,760,400,170,170,{fill:'rgba(241,227,194,.15)'});
  circ(c,760,400,128,{fill:P.cream});
  [[720,360,26],[800,430,18],[790,340,12],[700,440,20]].forEach(b=>circ(c,b[0],b[1],b[2],{fill:'rgba(201,162,107,.35)'}));
  [[1260,'#173034',.9],[1360,'#224349',.95],[1480,'#122a2c',1]].forEach((h,i)=>{c.beginPath();c.moveTo(-300,h[0]);for(let x=-300;x<=1400;x+=100)c.quadraticCurveTo(x+50,h[0]-80*(.4+rnd(x+i*13)),x+100,h[0]-18);c.lineTo(1400,2300);c.lineTo(-300,2300);c.closePath();c.globalAlpha=h[2];c.fillStyle=h[1];c.fill()});
  c.globalAlpha=1;
  for(let i=0;i<70;i++){const sp=40+rnd(i+300)*70,x=((rnd(i+120)*1700+t*sp)%1700+1700)%1700-300,y=((rnd(i+220)*2600+t*(70+rnd(i+400)*90))%2600+2600)%2600-300;circ(c,x,y,3+rnd(i+500)*5,{fill:'rgba(241,227,194,.82)'})}
}
export function room(c,t=0){
  const g=c.createLinearGradient(0,-300,0,2300);g.addColorStop(0,'#8a5a32');g.addColorStop(.6,'#a06a3c');g.addColorStop(.75,'#6e4528');g.addColorStop(1,'#4a2e1c');
  c.fillStyle=g;c.fillRect(-300,-300,1700,2600);
  for(let x=-300;x<=1400;x+=120){c.strokeStyle='rgba(42,26,16,.22)';c.lineWidth=5;c.beginPath();c.moveTo(x,-300);c.lineTo(x,1320);c.stroke()}
  c.fillStyle='#5b3a22';c.fillRect(-300,1320,1700,980);
  for(let y=1380;y<2300;y+=110){c.strokeStyle='rgba(42,26,16,.35)';c.lineWidth=4;c.beginPath();c.moveTo(-300,y);c.lineTo(1400,y);c.stroke()}
  const gl=c.createRadialGradient(250,470,10,250,470,560);gl.addColorStop(0,'rgba(255,214,140,.55)');gl.addColorStop(1,'rgba(255,214,140,0)');
  c.fillStyle=gl;c.fillRect(-300,-300,1700,2600);
  wash(c,q=>q.roundRect(635,330,270,350,8),'#17343a','#2a5a5e',41,[[60,-30,90,120,.3],[-50,60,70,90,.2]]);
  circ(c,830,430,52,{fill:P.cream});
  for(let i=0;i<12;i++)circ(c,660+rnd(i+60)*220,360+rnd(i+80)*290,2+rnd(i+9)*3,{fill:'rgba(241,227,194,.8)'});
  c.strokeStyle=P.ochre;c.lineWidth=20;c.strokeRect(620,315,300,380);
  c.strokeStyle=P.ink;c.lineWidth=7;c.strokeRect(610,305,320,400);
  c.beginPath();c.moveTo(770,325);c.lineTo(770,685);c.moveTo(635,505);c.lineTo(905,505);c.stroke();
  wash(c,q=>{q.moveTo(110,755);q.lineTo(145,690);q.lineTo(190,690);q.lineTo(225,755);q.closePath()},P.crim,'#d4663f',47);
  wash(c,q=>q.roundRect(155,740,30,150,8),P.ochre,'#d98c3a',49);
  oval(c,170,895,95,24,{fill:'#3a2416',stroke:P.ink,w:7});
  oval(c,170,760,100,34,{fill:'rgba(255,220,150,.45)',stroke:P.ink,w:7});
}
export function fat(c,{t=0}={}){
  const pulse=1+Math.sin(t*2)*.025;
  c.save();c.scale(pulse,pulse);
  wash(c,q=>{q.moveTo(-102,-8);q.bezierCurveTo(-105,-52,-52,-68,-10,-60);q.bezierCurveTo(38,-76,98,-54,104,-6);q.bezierCurveTo(108,42,52,64,4,58);q.bezierCurveTo(-48,70,-104,46,-102,-8);q.closePath()},P.sepia,'#e8c279',3,[[-30,-24,58,32,.35],[36,18,64,34,.3],[8,-4,42,26,.22]]);
  oval(c,-38,-28,30,14,{fill:'rgba(241,227,194,.4)'});
  oval(c,40,24,26,11,{fill:'rgba(181,101,29,.28)'});
  c.restore();
}
export function cell(c,{fill=1,t=0}={}){
  const f=clamp(fill,0,1),r=100*Math.cbrt(f);
  wash(c,q=>q.arc(0,0,125,0,TAU),P.cream,P.sepia,5,[[-40,-40,80,70,.25],[40,30,90,75,.2]],LW);
  c.save();c.beginPath();c.arc(0,0,121,0,TAU);c.clip();
  const g=c.createRadialGradient(-35,-40,10,0,0,115);g.addColorStop(0,'#f6dc8c');g.addColorStop(.7,'#d9a640');g.addColorStop(1,'#b5651d');
  c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();
  c.strokeStyle=P.ochre;c.lineWidth=6;c.stroke();
  oval(c,-r*.28,-r*.3,r*.28,r*.16,{fill:'rgba(241,227,194,.55)'});
  c.restore();
  circ(c,0,0,125,{stroke:P.ink,w:LW});
  wash(c,q=>q.arc(84,-56,27,0,TAU),P.teal,'#6e9a96',7,[[0,0,16,16,.3]],7);
  circ(c,90,-62,7,{fill:P.ink});
}
export function muscle(c,{burn=0,t=0}={}){
  const b=clamp(burn,0,1);
  const p=new Path2D(ARM);
  c.save();c.translate(0,Math.sin(t*2)*4);
  c.save();c.clip(p);c.fillStyle=P.ochre;c.fillRect(-320,-280,620,520);
  c.fillStyle='#e0a05a';c.globalAlpha=.4;c.beginPath();c.ellipse(-40,-80,150,90,-.3,0,TAU);c.fill();
  c.fillStyle='#8a3f12';c.globalAlpha=.35;c.beginPath();c.ellipse(-80,120,170,60,.2,0,TAU);c.fill();
  if(b>0){c.globalAlpha=.25+b*.45;c.fillStyle=P.crim;c.beginPath();c.ellipse(20,-30,240,190,0,0,TAU);c.fill();c.globalAlpha=1}
  c.restore();
  svg(c,ARM_LINES,{stroke:P.ink,w:7});
  svg(c,ARM,{stroke:P.ink,w:LW});
  if(b>.05){for(let i=0;i<3;i++){const x=-170+i*130,y=-220-30*Math.sin(t*5+i);c.globalAlpha=b;c.strokeStyle=P.crim;c.lineWidth=8;c.beginPath();c.moveTo(x,y+26);c.quadraticCurveTo(x+16,y,x,y-26);c.stroke()};c.globalAlpha=1}
  c.restore();
}
export function toilet(c){
  wash(c,q=>q.roundRect(-205,-240,125,230,16),P.cream,P.sepia,9,[[-30,-40,40,70,.25],[20,50,35,45,.18]]);
  wash(c,q=>q.roundRect(-195,-268,105,36,10),P.ochre,'#d98c3a',11);
  circ(c,-150,-205,13,{fill:P.ochre,stroke:P.ink,w:7});
  wash(c,q=>{q.moveTo(-155,-30);q.bezierCurveTo(-150,-80,80,-84,158,-40);q.bezierCurveTo(190,20,150,120,58,150);q.lineTo(64,214);q.bezierCurveTo(120,232,120,268,40,268);q.lineTo(-70,268);q.bezierCurveTo(-120,268,-120,238,-52,214);q.lineTo(-58,150);q.bezierCurveTo(-140,112,-160,40,-155,-30);q.closePath()},P.cream,P.sepia,13,[[30,-10,80,45,.28],[-30,80,55,50,.2],[50,170,65,34,.18]]);
  oval(c,-28,-36,158,42,{fill:P.teal});
  oval(c,-28,-46,150,34,{fill:P.cream});
  oval(c,-28,-52,120,20,{fill:'rgba(63,107,105,.35)',stroke:P.ink,w:7});
  oval(c,-20,-2,104,26,{fill:'rgba(42,26,16,.18)'});
  c.strokeStyle=P.ink;c.lineWidth=7;c.beginPath();c.moveTo(-110,100);c.bezierCurveTo(-20,132,80,108,128,84);c.stroke();
}
export function cross(c,{u=1}={}){
  const s=.55+.45*clamp(u,0,1);
  c.save();c.scale(s,s);c.globalAlpha=clamp(u*1.6,0,1);
  for(const dir of [1,-1]){
    c.save();c.rotate(dir*.04);
    c.lineCap='round';c.strokeStyle=P.ink;c.lineWidth=94;c.beginPath();c.moveTo(-205*dir,-205);c.quadraticCurveTo(10,-16,205*dir,205);c.stroke();
    c.strokeStyle=P.crim;c.lineWidth=70;c.beginPath();c.moveTo(-205*dir,-205);c.quadraticCurveTo(10,-16,205*dir,205);c.stroke();
    c.strokeStyle='rgba(241,227,194,.18)';c.lineWidth=16;c.beginPath();c.moveTo(-185*dir,-190);c.quadraticCurveTo(0,-20,180*dir,175);c.stroke();
    c.restore();
  }
  c.restore();
}
export function person(c,{breath=0,lungs=0,t=0}={}){
  const br=clamp(breath,0,1),hl=clamp(lungs,0,1),bob=Math.sin(t*1.8)*3;
  c.save();c.translate(0,bob);
  // arms
  for(const d of [-1,1]){wash(c,q=>{q.moveTo(d*238,-176);q.bezierCurveTo(d*330,-120,d*330,100,d*284,250);q.bezierCurveTo(d*268,296,d*210,286,d*208,238);q.bezierCurveTo(d*228,90,d*212,-60,d*180,-140);q.closePath()},P.sepia,P.teal,21+d,[[d*40,-30,45,80,.28]]);
    wash(c,q=>q.ellipse(d*248,268,38,44,0,0,TAU),P.cream,P.sepia,25+d,[[0,0,24,26,.2]],LW);}
  // torso
  wash(c,q=>{q.moveTo(-238,-190);q.bezierCurveTo(-200,-232,-120,-246,-70,-238);q.lineTo(-58,-268);q.lineTo(58,-268);q.lineTo(70,-238);q.bezierCurveTo(120,-246,200,-232,238,-190);q.bezierCurveTo(200,-90,195,80,190,210);q.bezierCurveTo(186,360,176,470,166,548);q.lineTo(-166,548);q.bezierCurveTo(-176,470,-186,360,-190,210);q.bezierCurveTo(-195,80,-200,-90,-238,-190);q.closePath()},P.sepia,P.ochre,31,[[-80,-40,70,120,.3],[100,180,80,110,.26],[-40,320,90,80,.2],[60,-120,60,70,.2]]);
  // chest panel with lungs
  wash(c,q=>{q.moveTo(-150,-150);q.bezierCurveTo(-90,-200,90,-200,150,-150);q.bezierCurveTo(170,-40,160,120,140,190);q.bezierCurveTo(60,220,-60,220,-140,190);q.bezierCurveTo(-160,120,-170,-40,-150,-150);q.closePath()},P.cream,P.sepia,35,[[-60,0,80,90,.22],[60,60,70,70,.18]],7);
  // windpipe
  c.save();c.lineCap='round';c.strokeStyle=P.ink;c.lineWidth=42;c.beginPath();c.moveTo(0,-322);c.lineTo(0,-40);c.stroke();c.strokeStyle='#d8b98c';c.lineWidth=26;c.beginPath();c.moveTo(0,-322);c.lineTo(0,-40);c.stroke();
  c.strokeStyle=P.ink;c.lineWidth=18;c.beginPath();c.moveTo(0,-42);c.lineTo(-68,6);c.moveTo(0,-42);c.lineTo(68,6);c.stroke();c.restore();
  // lungs
  const lc=mix('#51605c','#e08a7a',hl),lr=mix('#71817b','#f1b0a0',hl);
  for(const d of [-1,1]){const s=0.55+0.45*br;
    c.save();c.translate(d*68,20);c.scale(s,s);
    wash(c,q=>{q.moveTo(d*10,-128);q.bezierCurveTo(d*88,-140,d*130,-60,d*120,20);q.bezierCurveTo(d*114,86,d*66,118,d*14,100);q.bezierCurveTo(d*-6,40,d*-8,-70,d*10,-128);q.closePath()},lr,lc,41+d*3,[[-d*20,-30,40,60,.35],[d*30,40,45,40,.25]],8);
    c.strokeStyle='rgba(42,26,16,.4)';c.lineWidth=5;for(let i=0;i<3;i++){c.beginPath();c.moveTo(d*20,-60+i*44);c.quadraticCurveTo(d*60,-40+i*44,d*92,-20+i*44);c.stroke()}
    c.restore();}
  // neck
  wash(c,q=>q.roundRect(-52,-322,104,110,26),P.cream,P.sepia,45,[[0,10,40,40,.2]],8);
  // head
  wash(c,q=>q.ellipse(0,-420,116,150,0,0,TAU),P.cream,P.sepia,47,[[-35,-60,55,60,.22],[40,40,50,55,.18]]);
  // hair
  wash(c,q=>{q.moveTo(-112,-450);q.bezierCurveTo(-122,-540,-60,-580,0,-578);q.bezierCurveTo(66,-580,124,-534,114,-446);q.bezierCurveTo(96,-500,60,-520,10,-512);q.bezierCurveTo(-40,-524,-94,-498,-112,-450);q.closePath()},P.ink,'#4b3424',49,[[-20,-20,40,25,.3]]);
  // ears
  oval(c,-116,-420,18,28,{fill:P.sepia,stroke:P.ink,w:8});oval(c,116,-420,18,28,{fill:P.sepia,stroke:P.ink,w:8});
  // eyes
  for(const d of [-1,1]){oval(c,d*40,-442,22,15,{fill:'#fff',stroke:P.ink,w:7});circ(c,d*44,-442,9,{fill:P.ink});c.beginPath();c.moveTo(d*20,-466);c.quadraticCurveTo(d*40,-478,d*60,-464);c.strokeStyle=P.ink;c.lineWidth=7;c.stroke()}
  // nose
  c.strokeStyle=P.ink;c.lineWidth=7;c.beginPath();c.moveTo(0,-438);c.bezierCurveTo(-14,-410,-18,-396,-2,-394);c.lineTo(10,-394);c.stroke();
  // mouth exact (0,-330)
  const mo=clamp(br*.7,.08,1);
  oval(c,0,-330,30+10*br,12+16*mo,{fill:'#6b2a22',stroke:P.ink,w:8});
  if(br>.1)oval(c,0,-326,18*br,10*mo,{fill:'rgba(241,227,194,.35)'});
  // belly
  oval(c,0,480,152,72,{fill:'none',stroke:'rgba(42,26,16,.35)',w:7});
  c.restore();
}
export function vessel(c,{t=0}={}){
  wash(c,q=>q.roundRect(-540,-150,1080,300,60),'#5e2320','#3f6b69',51,[[-260,-40,160,70,.3],[180,50,200,60,.22],[0,-80,140,40,.18]],LW);
  c.save();c.beginPath();c.roundRect(-540,-150,1080,300,60);c.clip();
  c.globalAlpha=.25;c.fillStyle=P.crim;
  for(let i=0;i<5;i++){c.beginPath();c.ellipse(-500+i*240,-80+i%2*120,170,40,0,0,TAU);c.fill()}
  c.globalAlpha=1;
  for(let i=0;i<11;i++){
    const y=-108+(i%3)*96+rnd(i+70)*20, x=((rnd(i+20)*1180+t*(70+rnd(i+140)*55))%1180+1180)%1180-590;
    oval(c,x,y,38,27,{fill:P.crim,stroke:P.ink,w:6});
    oval(c,x,y,20,13,{fill:'rgba(42,26,16,.35)'});
    oval(c,x-9,y-8,10,5,{fill:'rgba(241,227,194,.3)'});
  }
  c.restore();
  c.beginPath();c.roundRect(-540,-150,1080,300,60);c.strokeStyle=P.ink;c.lineWidth=LW;c.stroke();
}
export function water(c){
  wash(c,q=>{q.moveTo(0,-82);q.bezierCurveTo(14,-50,66,-8,66,34);q.bezierCurveTo(66,78,36,102,0,102);q.bezierCurveTo(-36,102,-66,78,-66,34);q.bezierCurveTo(-66,-8,-14,-50,0,-82);q.closePath()},P.teal,'#77a8a2',53,[[-20,10,34,46,.35],[22,42,32,32,.25]]);
  oval(c,-24,26,13,26,{fill:'rgba(241,227,194,.5)'});
  circ(c,18,52,6,{fill:'rgba(241,227,194,.35)'});
}
export function co2(c){
  const ball=(x,y,r,base,tint,seed)=>{wash(c,q=>q.arc(x,y,r,0,TAU),base,tint,seed,[[-r*.3,-r*.3,r*.5,r*.4,.32]],9);oval(c,x-r*.3,y-r*.35,r*.25,r*.15,{fill:'rgba(241,227,194,.4)'})};
  ball(-84,0,42,P.crim,'#d4663f',61);ball(84,0,42,P.crim,'#d4663f',63);
  ball(0,0,46,'#3a2a20','#6d5a48',65);
}
export function layers(c,px=0,zoom=1,back,mid,front){
  const go=(s,z,fn,blur)=>{if(!fn)return;c.save();c.translate(540+px*s,960);c.scale(z,z);c.translate(-540,-960);if(blur)c.filter='blur(10px)';fn(c);c.restore()};
  go(.25,1+(zoom-1)*.3,back,false);
  go(1,zoom,mid,false);
  go(2.2,1+(zoom-1)*1.8,front,true);
}
export function gent(c,{face='calm',t=0}={}){
  const bob=Math.sin(t*1.6)*3;
  c.save();c.translate(0,bob);
  oval(c,0,4,185,22,{fill:'rgba(42,26,16,.32)'});
  for(const x of [-78,78])wash(c,q=>q.roundRect(x-58,-50,116,52,18),'#3a2a1e','#5a4030',3+x,[[-20,-12,28,16,.3]]);
  wash(c,q=>{q.moveTo(-132,-365);q.lineTo(132,-365);q.lineTo(120,-44);q.lineTo(12,-44);q.lineTo(0,-238);q.lineTo(-12,-44);q.lineTo(-120,-44);q.closePath()},'#3f514f',P.teal,7,[[-40,-40,45,90,.26],[40,20,50,70,.2]]);
  wash(c,q=>{q.moveTo(165,-628);q.bezierCurveTo(240,-590,248,-470,226,-372);q.bezierCurveTo(218,-334,176,-334,160,-360);q.bezierCurveTo(174,-450,160,-540,134,-600);q.closePath()},P.ochre,'#d98c3a',19,[[30,-40,35,80,.28]]);
  wash(c,q=>{q.moveTo(-165,-628);q.bezierCurveTo(-240,-590,-248,-470,-226,-372);q.bezierCurveTo(-218,-334,-176,-334,-160,-360);q.bezierCurveTo(-174,-450,-160,-540,-134,-600);q.closePath()},P.ochre,'#d98c3a',17,[[-30,-40,35,80,.28]]);
  circ(c,-200,-340,30,{fill:P.cream,stroke:P.ink,w:8});circ(c,200,-340,30,{fill:P.cream,stroke:P.ink,w:8});
  wash(c,q=>{q.moveTo(-162,-646);q.bezierCurveTo(-216,-560,-224,-430,-204,-352);q.bezierCurveTo(-188,-300,-100,-278,0,-276);q.bezierCurveTo(100,-278,188,-300,204,-352);q.bezierCurveTo(224,-430,216,-560,162,-646);q.bezierCurveTo(120,-674,-120,-674,-162,-646);q.closePath()},P.ochre,'#e09a4e',11,[[-120,-60,65,120,.3],[110,-160,70,90,.22],[0,-90,80,45,.18],[90,-330,80,50,.2]]);
  wash(c,q=>{q.moveTo(-44,-650);q.lineTo(44,-650);q.lineTo(25,-478);q.lineTo(0,-436);q.lineTo(-25,-478);q.closePath()},P.cream,P.sepia,13,[[0,-50,25,70,.25]]);
  for(let i=0;i<4;i++)circ(c,-2,-432+i*44,8,{fill:'#3a2416'});
  c.strokeStyle='rgba(42,26,16,.45)';c.lineWidth=6;c.beginPath();c.moveTo(-180,-610);c.quadraticCurveTo(-196,-470,-184,-390);c.stroke();
  wash(c,q=>q.roundRect(-48,-676,96,66,22),P.cream,P.sepia,21,[[0,10,36,26,.22]],8);
  // head
  wash(c,q=>q.ellipse(0,-702,108,100,0,0,TAU),P.cream,P.sepia,23,[[-36,-36,48,42,.24],[46,26,42,36,.2]]);
  oval(c,-108,-700,18,26,{fill:P.sepia,stroke:P.ink,w:8});
  oval(c,104,-686,30,24,{fill:P.cream,stroke:P.ink,w:8});
  // cheeks
  if(face==='blow'){wash(c,q=>q.arc(64,-670,46,0,TAU),P.cream,'#e0a070',25,[[-10,-10,30,24,.32]],8);oval(c,50,-668,26,18,{fill:'rgba(163,48,43,.28)'})}
  else oval(c,42,-674,28,20,{fill:'rgba(163,48,43,.22)'});
  // eyes & brows
  for(const ex of [-28,38]){
    if(face==='shock'){circ(c,ex,-718,13,{fill:'#fff',stroke:P.ink,w:6});circ(c,ex+3,-718,6,{fill:P.ink})}
    else if(face==='blow'){c.strokeStyle=P.ink;c.lineWidth=7;c.beginPath();c.moveTo(ex-12,-716);c.quadraticCurveTo(ex,-704,ex+12,-716);c.stroke()}
    else{oval(c,ex,-718,12,8,{fill:'#fff',stroke:P.ink,w:5});circ(c,ex+4,-718,5,{fill:P.ink})}
    c.strokeStyle=P.ink;c.lineWidth=8;c.beginPath();
    if(face==='shock'){c.moveTo(ex-16,-744);c.quadraticCurveTo(ex,-760,ex+16,-744)}
    else if(face==='blow'){c.moveTo(ex-16,-740);c.lineTo(ex+14,-730)}
    else{c.moveTo(ex-16,-740);c.quadraticCurveTo(ex,-748,ex+16,-738)}
    c.stroke();
  }
  // nose
  c.strokeStyle=P.ink;c.lineWidth=7;c.beginPath();c.moveTo(92,-700);c.quadraticCurveTo(118,-690,104,-676);c.stroke();
  // moustache & mouth
  c.save();c.strokeStyle=P.ink;c.lineWidth=15;c.lineCap='round';
  if(face==='blow'){c.beginPath();c.moveTo(30,-646);c.quadraticCurveTo(64,-666,98,-644);c.stroke();c.beginPath();c.moveTo(30,-646);c.quadraticCurveTo(4,-660,-18,-642);c.stroke();circ(c,106,-644,13,{fill:'#7a2e26',stroke:P.ink,w:7})}
  else if(face==='shock'){c.beginPath();c.moveTo(24,-650);c.quadraticCurveTo(60,-632,98,-654);c.stroke();c.beginPath();c.moveTo(24,-650);c.quadraticCurveTo(4,-652,-16,-640);c.stroke();oval(c,62,-624,20,25,{fill:'#4a1c18',stroke:P.ink,w:7})}
  else{c.beginPath();c.moveTo(26,-648);c.quadraticCurveTo(64,-668,100,-646);c.stroke();c.beginPath();c.moveTo(26,-648);c.quadraticCurveTo(6,-656,-14,-644);c.stroke();c.lineWidth=8;c.beginPath();c.moveTo(40,-622);c.quadraticCurveTo(64,-610,88,-624);c.stroke()}
  c.restore();
  // bowler hat
  wash(c,q=>{q.moveTo(-98,-792);q.bezierCurveTo(-104,-840,-84,-858,-60,-860);q.lineTo(60,-860);q.bezierCurveTo(84,-858,104,-840,98,-792);q.closePath()},'#33261c','#5a4432',29,[[-30,-30,40,28,.32],[36,-12,34,22,.24]]);
  wash(c,q=>q.roundRect(-100,-810,200,20,8),P.crim,'#d4663f',31,[[-40,0,50,10,.3]],7);
  wash(c,q=>q.ellipse(0,-790,132,22,0,0,TAU),'#33261c','#5a4432',33,[[-50,-4,60,12,.25],[40,-2,50,10,.2]]);
  c.restore();
}
