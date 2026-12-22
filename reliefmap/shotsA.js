import {THREE,clamp,lerp,ss,pop,TAU,group,onPath,show} from './lib3.js';
import {buildMap,sticker,stamp,RIVER} from './kit.js';

const mixCam=(a,b,u)=>({cx:lerp(a.cx,b.cx,u),cy:lerp(a.cy,b.cy,u),width:lerp(a.width,b.width,u),yaw:lerp(a.yaw||0,b.yaw||0,u),pitch:lerp(a.pitch||-26,b.pitch||-26,u)});
const easeCam=(prev,des,t,start)=>{const k=ss(0,.6,t-start);return mixCam(prev,des,k)};

const PREV={
  1:{cx:-3,cy:4.3,width:7,yaw:0,pitch:-28},
  2:{cx:-3,cy:4.3,width:6,yaw:0,pitch:-28},
  3:{cx:4,cy:-6,width:6,yaw:0,pitch:-24},
  4:{cx:-3,cy:4.3,width:5,yaw:0,pitch:-24},
  5:{cx:2.4,cy:1,width:6,yaw:0,pitch:-24}
};

export function build(){
  const root=group();
  const map=buildMap();root.add(map.root);
  const mk=(kind,size)=>{
    const g=sticker(kind,size),sh=g.children[0],card=g.children[1];
    sh.position.z=-.5;g.userData={sh,card,size};return g;
  };
  const peg=(st,x,y,t,i,sc,amp=1)=>{
    const u=st.userData;st.visible=true;
    st.position.set(
      x+.035*Math.sin(t*2.3)*(i%2?-1:1)*amp,
      y+.05*Math.sin(t*3.1)*(i%2?1:-1)*amp,
      1.2
    );
    u.card.rotation.set(0,.10*Math.sin(t*1.7+i)*amp,.035*Math.sin(t*2.1+i)*amp);
    u.sh.visible=true;
    st.scale.setScalar(Math.max(1e-4,sc));
  };

  // 1: ten fat stickers, two rows of five
  const s1=group();root.add(s1);
  const fat1=[],fatPos=[];
  for(let i=0;i<10;i++){
    const st=mk('fat',1.1);s1.add(st);fat1.push(st);
    const col=i%5,row=(i/5)|0;
    fatPos.push({x:-5.1+col*1.05,y:row?3.68:4.95});
  }

  // 2: arm, toilet, two WRONG stamps
  const s2=group();root.add(s2);
  const arm2=mk('arm',3),toilet2=mk('toilet',3);
  const stampM=stamp('WRONG'),stampP=stamp('WRONG');
  stampM.rotation.z=-.12;stampP.rotation.z=-.12;
  s2.add(arm2,toilet2,stampM,stampP);

  // 3: seven cells in a hexagon, centre last
  const s3=group();root.add(s3);
  const cells=[],cellPos=[];
  for(let k=0;k<6;k++){
    const a=k*TAU/6+Math.PI/6;
    cellPos.push({x:-3+Math.cos(a)*2.05,y:4.3+Math.sin(a)*2.05});
  }
  cellPos.push({x:-3,y:4.3});
  for(let i=0;i<7;i++){const st=mk('cell',1.7);s3.add(st);cells.push(st)}

  // 4: small fat stickers riding the river
  const s4=group();root.add(s4);
  const riders=[];
  for(let i=0;i<6;i++){const st=mk('fat',.7);s4.add(st);riders.push(st)}

  // 5: muscle arm, flames, oxygen stickers
  const s5=group();root.add(s5);
  const arm5=mk('arm',2.6);
  const flamePos=[{x:1.6,y:1.5},{x:4.8,y:1.4},{x:1.75,y:.55},{x:4.85,y:.75},{x:3.2,y:2.65}];
  const flames=[];
  for(let i=0;i<flamePos.length;i++){const st=mk('flame',.85);s5.add(st);flames.push(st)}
  const oxPos=[{x:1.7,y:2.1},{x:4.7,y:2.2},{x:1.95,y:.15},{x:4.65,y:.1}];
  const oxy=[];
  for(let i=0;i<oxPos.length;i++){const st=mk('o2',.8);s5.add(st);oxy.push(st)}
  s5.add(arm5);

  const shots={
    1:(t,beat,p,W)=>{
      show(root,map.root,s1);map.set({river:1,route:1});
      const Aw={cx:-3,cy:4.3,width:7,yaw:0,pitch:-28},Bw={cx:-3,cy:4.3,width:6,yaw:0,pitch:-28};
      const cam=easeCam(PREV[1],mixCam(Aw,Bw,p),t,beat.start);
      const Wwhere=W('Where');
      for(let i=0;i<10;i++){
        const st=fat1[i],b=fatPos[i],u=st.userData;
        const flyAt=Wwhere+i*.055,fu=ss(flyAt,flyAt+.75,t);
        const ang=i*TAU/10+.35;
        if(fu>0){
          st.visible=true;
          st.position.set(b.x+Math.cos(ang)*6*fu,b.y+Math.sin(ang)*5.2*fu,1.2+2.2*fu);
          st.rotation.z=(i%2?1:-1)*fu*2.2;
          u.card.rotation.set(0,0,0);
          u.sh.visible=fu<.04;
          st.scale.setScalar(Math.max(1e-4,pop(t,-.5+i*.01)*(1-.35*fu)));
        }else{
          st.rotation.z=0;
          peg(st,b.x,b.y,t,i,pop(t,-.5+i*.01));
        }
      }
      return {cam,big:'10 KG',bigAt:0};
    },

    2:(t,beat,p,W)=>{
      show(root,map.root,s2);map.set({river:1,route:1});
      const Wm=W('muscle'),Wa=W('And'),Wp=W('poop');
      const A={cx:3.2,cy:1.2,width:6,yaw:0,pitch:-26};
      const SEA={cx:4,cy:-6,width:6,yaw:0,pitch:-24};
      const des=mixCam(A,SEA,ss(Wa,Wp,t));
      const cam=easeCam(PREV[2],des,t,beat.start);
      const armSc=pop(t,beat.start+.05)*(1-ss(Wa+.05,Wa+.5,t));
      peg(arm2,3.2,1.2,t,0,armSc);
      stampM.visible=t>=Wm;
      if(stampM.visible){
        const u=ss(0,1,clamp((t-Wm)/.26,0,1));
        stampM.position.set(3.2,2.35,2.3);
        stampM.scale.setScalar(Math.max(1e-4,lerp(1.8,1,u)*1.05));
      }
      peg(toilet2,4,-6,t,1,pop(t,Wa+.12));
      stampP.visible=t>=Wp;
      if(stampP.visible){
        const u=ss(0,1,clamp((t-Wp)/.26,0,1));
        stampP.position.set(4,-4.45,2.4);
        stampP.scale.setScalar(Math.max(1e-4,lerp(1.8,1,u)*.95));
      }
      return {cam};
    },

    3:(t,beat,p,W)=>{
      show(root,map.root,s3);map.set({river:1,route:1});
      const A={cx:-3,cy:4.3,width:7.5,yaw:0,pitch:-28};
      const B={cx:-3,cy:4.3,width:5,yaw:0,pitch:-24};
      const cam=easeCam(PREV[3],mixCam(A,B,p),t,beat.start);
      const Wdrop=W('drop'),Woil=W('oil');
      const grow=lerp(1,1.3,ss(Wdrop,Wdrop+.35,t));
      for(let i=0;i<7;i++){
        const at=beat.start+.12+i*.07;
        let sc=pop(t,at);
        if(i===6)sc*=grow;
        peg(cells[i],cellPos[i].x,cellPos[i].y,t,i,sc);
      }
      return {cam,labels:[{text:'oil',x:-3,y:4.85,z:1.9,at:Woil,dx:0,dy:-160}]};
    },

    4:(t,beat,p,W)=>{
      const Wl=W('let'),Wb=W('blood');
      const u=ss(Wl,Wb,t),head=onPath(RIVER,u);
      show(root,map.root,s4);map.set({river:u,route:1,names:1});
      const des={cx:head.x,cy:head.y,width:6,yaw:0,pitch:lerp(-26,-24,u)};
      const cam=easeCam(PREV[4],des,t,beat.start);
      for(let i=0;i<6;i++){
        const st=riders[i],s=clamp(u*1.18-i*.075,0,1);
        if(s<=.005)peg(st,-4.6+(i%3)*1.6,i<3?5.6:4.5,t,i,1.7*pop(t,beat.start+i*.04));
        else{
          const q=onPath(RIVER,s);
          const ox=.14*Math.sin(i*2.1),oy=(i%2?.24:-.24);
          const k=ss(0,.16,s);peg(st,lerp(-4.6+(i%3)*1.6,q.x+ox,k),lerp(i<3?5.6:4.5,q.y+oy,k),t,i,lerp(1.7,1.15,k));
        }
      }
      return {cam,labels:[{text:'blood',x:head.x,y:head.y,z:1.9,at:Wb,dx:70,dy:-160}]};
    },

    5:(t,beat,p,W)=>{
      show(root,map.root,s5);map.set({river:1,route:1});
      const A={cx:3.2,cy:1.2,width:6.4,yaw:0,pitch:-26};
      const B={cx:3.2,cy:1.2,width:5.4,yaw:0,pitch:-24};
      const cam=easeCam(PREV[5],mixCam(A,B,p),t,beat.start);
      const Wburn=W('burn'),Wox=W('oxygen');
      peg(arm5,3.2,1.2,t,0,pop(t,beat.start+.05));
      for(let i=0;i<flames.length;i++){
        const at=Wburn+i*.04,st=flames[i];
        st.visible=t>=at;
        if(st.visible){
          const flick=.86+.16*Math.sin(t*19+i*1.9);
          peg(st,flamePos[i].x,flamePos[i].y,t,i+2,Math.max(1e-4,pop(t,at)*flick));
        }
      }
      for(let i=0;i<oxy.length;i++){
        const at=Wox+i*.07,st=oxy[i],tg=oxPos[i];
        st.visible=t>=at;
        if(st.visible){
          const u=ss(at,at+.55,t);
          const x=tg.x+6*(1-u),y=tg.y+.12*Math.sin(t*3+i);
          peg(st,x,y,t,i+5,Math.max(1e-4,pop(t,at)*lerp(.75,1,u)));
        }
      }
      return {cam};
    }
  };
  return {root,shots};
}
