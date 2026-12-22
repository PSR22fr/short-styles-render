import {mat,box,soft,words,group,show,toilet3,cross3,clamp,lerp,ss,pop} from './lib3.js';
import {buildGuy,buildFatCube,buildTown,buildSign} from './kit.js';

const board=(txt,w,h,bg,tc)=>{
  const g=group();
  g.add(soft(w+.35,h+.3,.3,.12,mat(bg,{rough:.5}),0,0,0));
  const c=words(txt,w,h,{color:tc}); c.position.set(0,0,.16); g.add(c); return g;
};

export function build(){
  const root=group();

  const town=buildTown(); root.add(town);

  const guy=buildGuy({shirt:0x2b6be0}); const gRoot=guy.root; gRoot.position.set(-1.3,0,0); root.add(gRoot);

  const stack=group(); const cubes10=[];
  for(let i=0;i<10;i++){const c=buildFatCube(); cubes10.push(c); stack.add(c.root);} root.add(stack);

  const gymG=group();
  const gymSign=buildSign('MUSCLE GYM'); gymSign.position.set(-1.8,0,-.5); gymG.add(gymSign);
  const gymCube=buildFatCube(); gymG.add(gymCube.root);
  const gymX=cross3(0xe53026,1.5); gymX.position.set(-.7,2.5,2.2); gymG.add(gymX);
  root.add(gymG);

  const wcG=group();
  const toilet=toilet3(); toilet.position.set(31.4,0,-1.0); wcG.add(toilet);
  const wcSign=buildSign('TOILET',0x4d96ff); wcSign.position.set(28.6,0,-1.2); wcG.add(wcSign);
  const wcCube=buildFatCube(); wcCube.root.position.set(28.0,0,.9); wcG.add(wcCube.root);
  const wcX=cross3(0xe53026,1.5); wcX.position.set(31.1,1.9,1.9); wcG.add(wcX);
  root.add(wcG);

  const gx=-20, gz=-4.3;
  const cellG=group();
  const glass=box(5,5,5,mat(0x9fe0ff,{opacity:.25,rough:.1,glow:0x9fe0ff,glowI:.35}),gx,2.5,gz); cellG.add(glass);
  cellG.add(box(5.3,.22,5.3,mat(0xffffff,{rough:.5}),gx,.11,gz));
  const fatSign=board('FAT CELL',4.4,1.25,0xffc928,'#1b1f2a'); fatSign.position.set(gx,6.25,gz); cellG.add(fatSign);
  root.add(cellG);

  const cellCubes=group(); const cubes7=[]; const offs=[[-1.2,0,1.4],[0,0,1.4],[1.2,0,1.4],[-1.2,1.15,1.4],[1.2,1.15,1.4],[0,1.15,.15],[-.8,0,-.5]];
  for(let i=0;i<7;i++){const c=buildFatCube(); cubes7.push(c); cellCubes.add(c.root);} root.add(cellCubes);

  const bloodG=group();
  bloodG.add(box(22,.2,2.6,mat(0xe52222,{rough:.12,glow:0xe52222,glowI:.3}),-16,.12,1));
  const plates=[];
  for(let i=0;i<6;i++){const pl=box(1.5,.07,1.7,mat(0xff5a4a,{rough:.1,glow:0xff2a1a,glowI:.5}),-16,.26,1); bloodG.add(pl); plates.push(pl);}
  const bloodSign=buildSign('BLOOD',0xe53026); bloodSign.position.set(-16.4,0,-1.7); bloodG.add(bloodSign);
  root.add(bloodG);

  const engG=group();
  engG.add(box(7,5,3,mat(0xe53026,{rough:.5}),-40,2.5,-1.7));
  engG.add(box(2.7,3.0,.2,mat(0x2a0c08,{rough:.9}),-40,1.5,-.1));
  for(const sx of [-1.5,1.5])engG.add(box(.3,3.2,.3,mat(0xffc928,{rough:.5}),-40+sx,1.6,.0));
  engG.add(box(3.4,.32,.3,mat(0xffc928,{rough:.5}),-40,3.28,0));
  const flameM=[mat(0xff7a1a,{rough:.4,glow:0xff3c00,glowI:1.1}),mat(0xffc21a,{rough:.4,glow:0xff8c00,glowI:1.2})];
  const fspecs=[[-40.95,1.1],[-39.05,.95],[-40.45,1.3],[-39.55,1.2],[-40.0,1.55],[-40.75,1.0],[-39.25,.9]];
  const flames=fspecs.map(([fx,fh],i)=>{const m=box(.7,1,.45,flameM[i%2],fx,.15,.12); engG.add(m); return {m,fx,fh};});
  const o2G=group(); const o2s=[];
  for(let i=0;i<4;i++){
    const g=group();
    g.add(soft(1,1,1,.2,mat(0x2fd6ff,{rough:.3,glow:0x2fd6ff,glowI:.45}),0,.5,0));
    g.add(box(.24,.18,.28,mat(0x0b6b8a,{rough:.6}),-.27,.09,0));
    g.add(box(.24,.18,.28,mat(0x0b6b8a,{rough:.6}),.27,.09,0));
    const c=words('O2',.76,.48,{bg:'#e8fcff',color:'#06324a',r:14}); c.position.set(0,.62,.515); g.add(c);
    o2G.add(g); o2s.push(g);
  }
  engG.add(o2G);
  const muscleSign=board('MUSCLE',4.6,1.3,0xe53026,'#ffffff'); muscleSign.position.set(-40,5.8,0); engG.add(muscleSign);
  root.add(engG);

  const shots={
    1:(t,beat,p,W)=>{
      show(root,town,gRoot,stack);
      const wW=W('Where');
      const shock=t>=wW-.04;
      guy.set({face:shock?'shock':'happy',armL:shock?.9:0,armR:shock?.9:0,jump:shock?.22*Math.abs(Math.sin((t-wW)*13))*Math.exp(-Math.max(0,t-wW)*2.2):0});
      cubes10.forEach((c,i)=>{
        const col=i%2, row=(i-col)/2;
        const x0=1.1+col*1.0, y0=row*1.12;
        const wob=.05*Math.sin(t*9+i*1.7);
        const yb=.05*Math.sin(t*6+i*.9);
        const st=wW+i*.055, u=clamp((t-st)/.48,0,1), e=ss(0,1,u);
        const x=x0+9*e, y=y0+yb+2.6*Math.sin(Math.PI*u), rot=wob+u*4.5;
        c.root.position.set(x,y,0); c.root.rotation.set(0,0,rot);
        c.set({face:t>=st?'scared':'happy',squash:.12*Math.sin(t*7+i)});
      });
      return {cam:{cx:lerp(.3,.15,ss(0,1,p)),cy:lerp(2.9,2.8,ss(0,1,p)),width:lerp(6.6,6,ss(0,1,p)),yaw:0,pitch:0},big:'10 KG',bigAt:0,labels:[]};
    },
    2:(t,beat,p,W)=>{
      const wM=W('muscle'), wA=W('And'), wP=W('poop');
      if(t<wA){
        show(root,town,gymG);
        const u=ss(0,1,clamp((t-beat.start)/Math.max(.01,wA-beat.start),0,1));
        const x=lerp(1.2,-.5,ss(0,.85,u));
        const hop=Math.abs(Math.sin(t*10))*.34*(1-.6*u);
        gymCube.root.position.set(x,hop,.4); gymCube.root.rotation.set(0,0,.1*Math.sin(t*10));
        gymCube.set({face:t>=wM?'scared':'happy',squash:.18*Math.sin(t*10)});
        gymX.scale.setScalar(Math.max(1e-4,pop(t,wM)));
        return {cam:{cx:lerp(-.72,-.62,ss(0,1,p)),cy:2.4,width:lerp(6.05,5.9,ss(0,1,p)),yaw:0,pitch:0},labels:[]};
      }
      show(root,town,wcG);
      const u=ss(0,1,clamp((t-wA)/Math.max(.01,beat.end-wA),0,1));
      wcCube.root.position.set(28.0,.02+.08*Math.abs(Math.sin(t*7)),.9); wcCube.root.rotation.set(0,0,.06*Math.sin(t*9));
      wcCube.set({face:'scared',squash:.1*Math.sin(t*9)});
      wcX.scale.setScalar(Math.max(1e-4,pop(t,wP)));
      return {cam:{cx:lerp(30.1,30.3,u),cy:2.4,width:lerp(6.05,5.9,u),yaw:0,pitch:0},labels:[]};
    },
    3:(t,beat,p,W)=>{
      show(root,town,cellG,cellCubes);
      const wD=W('drop');
      cubes7.forEach((c,i)=>{
        const [ox,oy,oz]=offs[i];
        let y=oy+.05*Math.sin(t*5+i*1.3);
        if(i===1&&t>=wD){const u=clamp((t-wD)*5,0,1); y+=Math.abs(Math.sin((t-wD)*8))*.85*u;}
        c.root.visible=true; c.root.scale.setScalar(1);
        c.root.position.set(gx+ox,y,gz+oz); c.root.rotation.set(0,0,.06*Math.sin(t*5+i*1.1));
        c.set({face:'happy',squash:.08*Math.sin(t*5+i*1.3)});
      });
      return {cam:{cx:-20,cy:lerp(3.3,3.0,ss(0,1,p)),width:lerp(8,5.5,ss(0,1,p)),yaw:0,pitch:0},labels:[]};
    },
    4:(t,beat,p,W)=>{
      show(root,town,cellG,cellCubes,bloodG);
      const wL=W('let');
      plates.forEach((pl,i)=>{const u=(((t*1.5)/20+i/6)%1+1)%1; pl.position.x=-26+20*u;});
      cubes7.forEach((c,i)=>{
        const [ox,oy,oz]=offs[i];
        const st=wL+i*.07;
        const ex=ss(0,1,clamp((t-st)/.65,0,1));
        const rideT=Math.max(0,t-st-.45);
        const x=lerp(gx+ox,gx+ox+.6,ex)+2.5*rideT;
        const z=lerp(gz+oz,1,ex);
        const y=lerp(oy,.24,ex)+1.2*Math.sin(Math.PI*clamp((t-st)/.7,0,1))+.08*Math.abs(Math.sin(t*9+i))*ex;
        c.root.visible=true; c.root.scale.setScalar(1);
        c.root.position.set(x,y,z); c.root.rotation.set(0,0,.12*Math.sin(t*8+i));
        c.set({face:'happy',squash:.1*Math.sin(t*8+i)});
      });
      return {cam:{cx:lerp(-19,-15,ss(0,1,p)),cy:lerp(2.2,2.15,p),width:7.5,yaw:0,pitch:0},labels:[]};
    },
    5:(t,beat,p,W)=>{
      show(root,town,cellCubes,engG);
      const wB=W('burn'), wO=W('oxygen');
      cubes7.forEach((c,i)=>{
        c.root.visible=i<4;
        if(i>=4)return;
        const st=wB-.2+i*.26, u=t<st?0:((t-st)/1.04)%1;
        const x=lerp(-45.6,-40.75,u), z=lerp(1.6,.35,u);
        const hop=.3*Math.abs(Math.sin(t*11+i*1.6))*(1-ss(.8,1,u));
        const sc=Math.max(1e-4,lerp(1,.12,ss(.82,1,u)));
        c.root.scale.setScalar(sc);
        c.root.position.set(x,hop,z); c.root.rotation.set(0,0,.14*Math.sin(t*11+i));
        c.set({face:t>st&&u>.85?'scared':'happy',squash:.15*Math.sin(t*11+i)});
      });
      const grow=.35+.95*ss(wB,wB+1.2,t);
      flames.forEach(({m,fx,fh},i)=>{
        const s=Math.max(1e-4,grow*fh*(.85+.15*Math.sin(t*13+i*2.1)));
        m.scale.set(Math.max(1e-4,s*.9),s,s);
        m.position.set(fx,.12+.5*s,.12);
      });
      o2s.forEach((g,i)=>{
        const st=wO+i*.16, u=t<st?0:((t-st)/(.16*o2s.length))%1;
        const x=lerp(-34.4,-39.5,u), z=.4+(i%2)*.7;
        const hop=.3*Math.abs(Math.sin(t*12+i*1.3))*(1-ss(.85,1,u));
        const sc=Math.max(1e-4,lerp(1,.15,ss(.85,1,u)));
        g.position.set(x,hop,z); g.rotation.set(0,0,.1*Math.sin(t*12+i*1.4)); g.scale.setScalar(sc);
      });
      return {cam:{cx:-40,cy:lerp(3.05,3.0,ss(0,1,p)),width:lerp(8,7,ss(0,1,p)),yaw:0,pitch:0},labels:[]};
    }
  };
  return {root,shots};
}
