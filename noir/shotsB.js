import {THREE,mat,box,soft,ball,cyl,ring,group,show,lerp,ss,pop,onPath} from './lib3.js';
import {buildScale} from './kit.js';
import {buildCells} from './cells.js';
import {buildPerson} from './person.js';
import {buildMolecule,buildDrops} from './bits.js';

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

function fly(d,t,at,delay,dur,pts){
  const st=at+delay,u=ss(st,st+dur,t);
  if(t<st||u>=.999){d.visible=false;return}
  d.visible=true;
  d.position.copy(onPath(pts,u));
  d.scale.setScalar(Math.max(1e-4,pop(t,st,.28)*(1-.55*ss(.78,1,u))));
}

export function build(){
  const root=group();
  const floorM=mat(0x0b1019,R9);

  // set 6: office desk, evidence bags
  const deskM=mat(0x3b2a20,R9), wallM=mat(0x101827,R9), darkM=mat(0x0c1018,R9), paperM=mat(0xd6cfbd,R9);
  const bagM=new THREE.MeshPhysicalMaterial({color:0xbfd8ff,transparent:true,opacity:.16,roughness:.15,metalness:0,clearcoat:.8,depthWrite:false});
  const office6=group();
  office6.add(box(16,.3,14,floorM,0,-.15,0),box(16,9,.35,wallM,0,4.5,-3.2));
  office6.add(soft(5.6,.22,3.2,.06,deskM,0,2.06,-.4));
  office6.add(box(5.2,1.7,2.4,deskM,0,1.1,-.5));
  for(const s of[-1,1]){
    const bag=box(1.3,1.3,.6,bagM,s*1.25,2.82,0);
    bag.rotation.y=s*.06;
    office6.add(bag);
    office6.add(box(.52,.24,.04,paperM,s*1.25,2.35,.34));
    office6.add(ball(.05,mat(0xc8372d,R9),s*1.25,2.35,.37));
  }
  office6.add(cyl(.12,.42,.45,darkM,1.5,5.0,-.6));
  lamp(office6,0xffbf6e,42,[1.5,5.0,-.6],[0,2.4,0],.5,true);
  const officeBlue=new THREE.PointLight(0x4a7dff,26,0,1); officeBlue.position.set(-2,3.2,3);
  const officeWarm=new THREE.PointLight(0xffb060,46,0,1); officeWarm.position.set(0,3.7,2.6);
  office6.add(officeBlue,officeWarm);
  const h2o=buildMolecule('h2o'); h2o.position.set(-1.25,2.82,.05);
  const co2=buildMolecule('co2'); co2.position.set(1.25,2.82,.05);
  office6.add(h2o,co2);
  const officeSet=group(office6);
  root.add(officeSet);

  // set 7: glass body hall
  const hall7=group();
  hall7.add(box(24,.3,20,floorM,0,-.7,-2),box(24,12,.4,mat(0x0d1422,R9),0,5,-5));
  const ringM=mat(0x4a8cff,{rough:.6,glow:0x4a8cff,glowI:1.5});
  const halo=ring(1.9,.07,ringM,0,-.53,0); halo.rotation.x=Math.PI/2;
  const halo2=ring(2.25,.035,mat(0x2f5fb8,{rough:.7,glow:0x2f5fb8,glowI:.8}),0,-.53,0); halo2.rotation.x=Math.PI/2;
  hall7.add(halo,halo2);
  const p7=buildPerson();
  const drops=buildDrops(18);
  for(const m of drops.items){m.material.emissive=new THREE.Color(0x3da5ff);m.material.emissiveIntensity=1.3}
  hall7.add(p7.root,drops.root);
  lamp(hall7,0xffc46b,38,[2.2,6.4,1.2],[0,2.5,0],.55,true);
  const hallBlue=new THREE.PointLight(0x4a7dff,14,0,1); hallBlue.position.set(-2.5,1.6,2.8);
  const hallWarm=new THREE.PointLight(0xffb060,16,0,1); hallWarm.position.set(2.2,1.0,2.6);
  hall7.add(hallBlue,hallWarm);
  root.add(hall7);

  // set 8: lungs, CO2 exit
  const lung8=group();
  lung8.add(box(24,.3,20,floorM,0,-.7,-2),box(24,12,.4,mat(0x0d1422,R9),0,5,-5));
  const p8=buildPerson();
  lung8.add(p8.root);
  lamp(lung8,0xffc46b,44,[2.4,6.2,1.5],[0,2.6,0],.52,true);
  const lungBlue=new THREE.PointLight(0x4a7dff,12,0,1); lungBlue.position.set(-2.2,2.4,2.5);
  const lungWarm=new THREE.PointLight(0xffb060,16,0,1); lungWarm.position.set(1.8,3.0,2.2);
  lung8.add(lungBlue,lungWarm);
  const co2s=[];
  for(let i=0;i<5;i++){
    const m=buildMolecule('co2');
    m.traverse(k=>{if(k.material){const red=k.material.color.r>k.material.color.b;
      k.material.emissive=new THREE.Color(red?0xff3a28:0x8a8a8a);k.material.emissiveIntensity=red?.9:.5;}});
    lung8.add(m); co2s.push(m);
  }
  root.add(lung8);

  // sets 9 and 11: scale
  const scale=buildScale();
  const scaleBlue=new THREE.PointLight(0x4a7dff,12,0,1); scaleBlue.position.set(-4,4,4);
  const scaleSet=group(scale.root,box(26,.24,20,floorM,0,-.24,-2),scaleBlue);
  root.add(scaleSet);

  // set 10: cells
  const cells=buildCells();
  const cellSet=group();
  cellSet.add(box(20,.24,14,floorM,0,-2.9,-1));
  cellSet.add(cells.root);
  const cellBlue=new THREE.PointLight(0x5f8fff,12,0,1); cellBlue.position.set(-3.2,2.2,3.4);
  const cellWarm=new THREE.PointLight(0xffb060,20,0,1); cellWarm.position.set(2.6,-.2,3.0);
  const cellRed=new THREE.PointLight(0xd8302a,0,0,1); cellRed.position.set(0,.5,4.2);
  cellSet.add(cellBlue,cellWarm,cellRed);
  root.add(cellSet);

  const shots={};

  shots[6]=(t,beat,p,W)=>{
    show(root,officeSet);
    const aw=W('water'), ac=W('carbon');
    h2o.visible=t>=aw; h2o.scale.setScalar(Math.max(1e-4,pop(t,aw,.42)*.64)); h2o.rotation.y=.6*t;
    co2.visible=t>=ac; co2.scale.setScalar(Math.max(1e-4,pop(t,ac,.42)*.58)); co2.rotation.y=-.5*t;
    return {
      cam:{cx:0,cy:lerp(2.75,2.7,p),width:lerp(4.2,3.7,ss(0,1,p)),yaw:lerp(-2,2,p),pitch:lerp(4,1,p)},
      labels:[
        {text:'EXHIBIT A: WATER',x:-1.25,y:3.45,z:.2,at:aw,dx:-40,dy:-150},
        {text:'EXHIBIT B: CO2',x:1.25,y:3.45,z:.2,at:ac,dx:40,dy:-150}
      ]
    };
  };

  shots[7]=(t,beat,p,W)=>{
    show(root,hall7);
    const sw=W('sweat'), pe=W('pee'), br=W('breath');
    p7.set({breath:.45+.35*Math.sin(t*3.4)});
    for(let i=0;i<6;i++){
      const s=(i%2?1:-1), k=(i>>1);
      fly(drops.items[i],t,sw,i*.12,1.15,[[s*(.3+.08*k),4.6,0.1+k*.06],[s*(1.0+.1*k),4.35,.28],[s*(1.55+.15*k),2.9-k*.25,.3]]);
    }
    for(let i=0;i<6;i++){
      const s=(i%2?1:-1), k=(i>>1);
      fly(drops.items[6+i],t,pe,i*.12,1.2,[[s*.18,k*.05,.45],[s*(.6+.12*k),-.05,.95],[s*(1.0+.15*k),-.38,1.25]]);
    }
    for(let i=0;i<6;i++){
      const s=(i%2?1:-1), k=(i>>1);
      fly(drops.items[12+i],t,br,i*.12,1.15,[[0,p7.mouth.y,p7.mouth.z],[s*.15,4.4,.95],[s*(.42+.1*k),5.0-k*.15,1.45]]);
    }
    return {
      cam:{cx:0,cy:2.2,width:lerp(5.3,5.1,ss(0,1,p)),yaw:lerp(-3,3,p),pitch:lerp(2,0,p)},
      labels:[
        {text:'SWEAT',x:-.5,y:4.55,z:.2,at:sw,dx:-230,dy:-120},
        {text:'PEE',x:-.15,y:.05,z:.6,at:pe,dx:300,dy:-90},
        {text:'BREATH',x:.05,y:4.15,z:.8,at:br,dx:300,dy:-60}
      ]
    };
  };

  shots[8]=(t,beat,p,W)=>{
    show(root,lung8);
    const only=W('only'), lungs=W('lungs');
    const glow=ss(only,only+1.3,t);
    p8.set({breath:.45+.4*Math.sin(t*3.6),lungGlow:glow});
    const start=beat.start+.25, period=2.2;
    for(let i=0;i<5;i++){
      const m=co2s[i], s=(i%2?1:-1), xo=s*.32;
      if(t<start){m.visible=false;continue}
      const ph=(t-start)/period+i*.2, u=ph-Math.floor(ph);
      m.visible=true;
      m.position.copy(onPath([[xo,2.25,.05],[xo*.7,2.8,.22],[0,3.9,.68],[s*.15,4.65,1.15],[s*.38,5.9,1.9]],u));
      m.scale.setScalar(Math.max(1e-4,.36*Math.sin(Math.PI*u)));
      m.rotation.z=u*3;
    }
    return {
      cam:{cx:0,cy:lerp(2.8,3.2,ss(0,1,p)),width:lerp(4.6,3.4,ss(0,1,p)),yaw:lerp(-3,3,p),pitch:lerp(3,1,p)},
      labels:[{text:'EXIT: LUNGS',x:0,y:2.4,z:.5,at:lungs,dx:100,dy:-170}]
    };
  };

  shots[9]=(t,beat,p,W)=>{
    show(root,scaleSet);
    const b0=W('breathe'), m0=W('more');
    const gone=8*ss(b0,Math.min(m0,beat.end),t);
    scale.set({gone});
    return {
      cam:{cx:0,cy:2.35,width:lerp(5.4,4.8,ss(0,1,p)),yaw:lerp(-2,2,p),pitch:4},
      big:'8.4 KG', bigAt:m0,
      labels:[]
    };
  };

  shots[10]=(t,beat,p,W)=>{
    show(root,cellSet);
    const sh=W('shrink'), wt=W('wait');
    const shrink=ss(sh,sh+1.25,t);
    cells.set({fill:lerp(1,.15,shrink),t});
    cellWarm.intensity=20*(1-.82*shrink);
    cellBlue.intensity=12*(1-.7*shrink);
    const pw=ss(wt,wt+.55,t);
    cellRed.intensity=26*pw*(.55+.45*Math.sin((t-wt)*3.6));
    return {
      cam:{cx:0,cy:0,width:lerp(5,6,ss(0,1,p)),yaw:lerp(-4,4,p),pitch:lerp(3,0,p)},
      labels:[{text:'STILL AT LARGE',x:1.15,y:1.5,z:.3,at:wt,dx:80,dy:-160}]
    };
  };

  shots[11]=(t,beat,p,W)=>{
    show(root,scaleSet);
    const gone=10*(1-ss(0,.8,p));
    scale.set({gone});
    return {
      cam:{cx:0,cy:2.35,width:5.4,yaw:0,pitch:6},
      big:'10 KG', bigAt:beat.start,
      labels:[]
    };
  };

  return {root,shots};
}
