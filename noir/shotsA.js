import {THREE,mat,box,soft,ball,group,show,lerp,ss,pop} from './lib3.js';
import {buildScale,buildBoard,buildOffice,buildFigure} from './kit.js';
import {buildCells} from './cells.js';
import {buildVessel} from './vessel.js';

const R9={rough:.9};

function makeX(w,m){
  const g=group();
  const a=box(w,.13,.06,m,0,0,0), b=box(w,.13,.06,m,0,0,.02);
  a.rotation.z=Math.PI/4; b.rotation.z=-Math.PI/4;
  g.add(a,b);
  return g;
}

export function build(){
  const root=group();
  const floorM=mat(0x0b1019,R9);

  // set 1: scale
  const scale=buildScale();
  const scaleBlue=new THREE.PointLight(0x4a7dff,12,0,1); scaleBlue.position.set(-4,4,4);
  const scaleSet=group(scale.root,box(26,.24,20,floorM,0,-.24,-2),scaleBlue);
  root.add(scaleSet);

  // set 2: evidence board
  const board=buildBoard();
  const redM=mat(0xe53026,{rough:.9,glow:0xe53026,glowI:.7});
  const xArm=makeX(1.5,redM), xWc=makeX(1.3,redM);
  xArm.position.set(-1.5,1.4,.47); xWc.position.set(1.5,-.6,.47);
  xArm.visible=xWc.visible=false;
  const boardSet=group(board.root,box(16,11,.3,mat(0x0d1523,R9),0,.2,-.5),box(18,.3,16,floorM,0,-4.25,4),xArm,xWc);
  root.add(boardSet);

  // sets 3 and 4: cells and vessel
  const cells=buildCells();
  const vessel=buildVessel();
  const bioLights=group();
  const bioBlue=new THREE.PointLight(0x5f8fff,12,0,1); bioBlue.position.set(-3.2,2.2,3.4);
  const bioWarm=new THREE.PointLight(0xffb060,20,0,1); bioWarm.position.set(2.6,-.2,3.0);
  bioLights.add(bioBlue,bioWarm);
  root.add(cells.root,vessel.root,bioLights);

  // set 5: office, figure, furnace
  const office=buildOffice();
  const fig=buildFigure();
  fig.root.position.set(.1,0,-2.85);
  const darkM=mat(0x10151f,R9);
  const amberM=mat(0xe0a030,{rough:.9,glow:0xe0a030,glowI:.3});
  const openM=mat(0xff8a20,{rough:.9,glow:0xff8a20,glowI:1.5});
  const FX=.55, FY=2.44, FZ=-1.52;
  const furnace=group();
  furnace.add(soft(.64,.5,.6,.06,darkM,0,0,0));
  furnace.add(box(.38,.24,.05,openM,0,-.02,.31));
  furnace.position.set(FX,FY,FZ);
  const fLight=new THREE.PointLight(0xff8a30,16,0,1); fLight.position.set(FX,FY+.05,FZ+.42);
  const blocks=[], oxy=[];
  for(let i=0;i<3;i++)blocks.push(soft(.26,.2,.26,.06,amberM,0,0,0));
  for(let i=0;i<5;i++)oxy.push(ball(.11,mat(0xbfe4ff,{rough:.5,glow:0x9fd4ff,glowI:1.6}),0,0,0));
  const officeSet=group(office.root,fig.root,furnace,fLight,...blocks,...oxy);
  root.add(officeSet);

  const shots={};

  shots[1]=(t,beat,p,W)=>{
    show(root,scaleSet);
    const at=W('Where');
    const gone=10*ss(at,beat.end,t);
    scale.set({gone});
    return {
      cam:{cx:0,cy:2.35,width:lerp(5.4,4.9,ss(0,1,p)),yaw:0,pitch:6},
      big:'10 KG', bigAt:0,
      labels:[{text:'CASE 01: MISSING',x:1.9,y:.3,z:1.4,at,dx:60,dy:-150}]
    };
  };

  shots[2]=(t,beat,p,W)=>{
    show(root,boardSet);
    const m=W('muscle'), a=W('And'), pp=W('poop');
    xArm.visible=t>=m; xArm.scale.setScalar(Math.max(1e-4,pop(t,m,.34)));
    xWc.visible=t>=pp; xWc.scale.setScalar(Math.max(1e-4,pop(t,pp,.34)));
    const u1=ss(beat.start,m,t), u2=ss(a,a+.55,t);
    const cx=lerp(lerp(0,-1.5,u1),1.5,u2);
    const cy=lerp(lerp(0,1.4,u1),-.6,u2);
    const width=lerp(6.6,3.6,u1)*lerp(1,.985,p);
    return {cam:{cx,cy,width,yaw:lerp(2,-2,p),pitch:0},labels:[]};
  };

  shots[3]=(t,beat,p,W)=>{
    show(root,cells.root,bioLights);
    cells.root.position.set(0,0,0); cells.root.scale.setScalar(1);
    const fill=lerp(.68,1,ss(.05,.75,p));
    cells.set({fill,t});
    return {
      cam:{cx:0,cy:0,width:lerp(6.5,5,p),yaw:lerp(-5,5,p),pitch:0},
      labels:[{text:'LOCATION: FAT CELL',x:1.03,y:1.78,z:.2,at:W('cells'),dx:80,dy:-170}]
    };
  };

  shots[4]=(t,beat,p,W)=>{
    show(root,cells.root,vessel.root,bioLights);
    cells.root.position.set(0,2.6,0); cells.root.scale.setScalar(.55);
    const let0=W('let');
    cells.set({fill:lerp(1,.84,ss(let0,beat.end,t)),t});
    vessel.root.position.set(0,-1.2,0);
    vessel.set({flow:lerp(1.0,1.5,p),fat:ss(let0,let0+.8,t),t});
    return {
      cam:{cx:0,cy:lerp(.72,.48,p),width:6.4,yaw:lerp(-4,4,p),pitch:lerp(4,1,p)},
      labels:[{text:'ROUTE: BLOOD',x:1.15,y:-.9,z:1.05,at:W('blood'),dx:90,dy:-165}]
    };
  };

  shots[5]=(t,beat,p,W)=>{
    show(root,officeSet);
    const burn=W('burn'), oxy0=W('oxygen'), mus=W('muscles');
    fig.set({turn:lerp(-.1,.1,p),lean:0,arm:0});
    const flare=pop(t,burn,.5);
    fLight.intensity=16+46*flare;
    openM.emissiveIntensity=(1.1+3.4*flare)*.9;
    for(let i=0;i<blocks.length;i++){
      const b=blocks[i];
      const t0=beat.start+.1+i*.34, u=ss(t0,t0+.95,t);
      b.position.set(
        lerp(-.35,FX,u),
        lerp(2.32,FY,u)+.14*Math.sin(Math.PI*u),
        lerp(-1.42-i*.2,FZ+.34,u)
      );
      b.scale.setScalar(Math.max(1e-4,lerp(1,.15,ss(.72,1,u))));
      b.visible=u<.995;
    }
    for(let i=0;i<oxy.length;i++){
      const o=oxy[i], ts=oxy0+i*.11, u=ss(ts,ts+.8,t);
      o.visible=t>=ts&&u<.995;
      if(!o.visible)continue;
      o.position.set(
        lerp(-1.05+.12*Math.sin(i*2.1),FX,u),
        lerp(4.5,FY+.08,u)+.4*Math.sin(Math.PI*u),
        lerp(-3.55,FZ+.4,u)
      );
      o.scale.setScalar(Math.max(1e-4,(.5+.6*ss(0,.18,u))*(1-.8*ss(.82,1,u))));
    }
    return {
      cam:{cx:lerp(-.05,.05,p),cy:2.75,width:lerp(5.2,4.4,ss(0,1,p)),yaw:0,pitch:lerp(6,2.5,p)},
      labels:[{text:'MUSCLE',x:.12,y:3.5,z:-2.3,at:mus,dx:250,dy:-250}]
    };
  };

  return {root,shots};
}
