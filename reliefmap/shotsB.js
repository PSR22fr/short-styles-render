import {THREE,clamp,lerp,ss,pop,TAU,group,onPath,show,words} from './lib3.js';
import {buildMap,sticker,ROUTE} from './kit.js';

const mixCam=(a,b,u)=>({cx:lerp(a.cx,b.cx,u),cy:lerp(a.cy,b.cy,u),width:lerp(a.width,b.width,u),yaw:lerp(a.yaw||0,b.yaw||0,u),pitch:lerp(a.pitch||-26,b.pitch||-26,u)});
const easeCam=(prev,des,t,start)=>{const k=ss(0,.6,t-start);return mixCam(prev,des,k)};

const PREV6={cx:3.2,cy:1.2,width:5.4,yaw:0,pitch:-24};
const END6={cx:3.2,cy:1,width:6,yaw:0,pitch:-24};
const END7={cx:3.5,cy:-.05,width:7.7,yaw:0,pitch:-24};
const END8={cx:0,cy:-4,width:6,yaw:0,pitch:-26};
const END9={cx:.2,cy:-4,width:6.6,yaw:0,pitch:-24};
const END10={cx:-3,cy:4.3,width:7,yaw:0,pitch:-28};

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

  // 6: water and co2 on muscle ridge
  const s6=group();root.add(s6);
  const qs=[0,1].map(()=>{const m=words('?',1.5,1.5,{color:'#0b3f8f',bg:'rgba(255,255,255,.96)',r:60,weight:900});s6.add(m);return m});
  const water6=mk('water',2.2),co2_6=mk('co2',2.6);
  s6.add(water6,co2_6);

  // 7: three water drops leaving for the sea
  const s7=group();root.add(s7);
  const drops=[],dropFrom=[{x:2.5,y:1.6},{x:3.3,y:.9},{x:4.1,y:.2}];
  const dropTo=[{x:5.7,y:2.9},{x:6,y:.3},{x:5.7,y:-2.3}];
  for(let i=0;i<3;i++){const st=mk('water',1.35);s7.add(st);drops.push(st)}

  // 8: co2 riding the route, lungs at the end
  const s8=group();root.add(s8);
  const routeCo2=[];
  for(let i=0;i<5;i++){const st=mk('co2',.9);s8.add(st);routeCo2.push(st)}
  const lungs8=mk('lungs',3.2);s8.add(lungs8);

  // 9: person breathing out eight co2
  const s9=group();root.add(s9);
  const person9=mk('person',3),breath=[];s9.add(person9);
  for(let i=0;i<8;i++){const st=mk('co2',.9);s9.add(st);breath.push(st)}

  // 10: seven cells shrinking on fat hills
  const s10=group();root.add(s10);
  const cells10=[],cellPos=[];
  for(let k=0;k<6;k++){
    const a=k*TAU/6+Math.PI/6;
    cellPos.push({x:-3+Math.cos(a)*2.05,y:4.3+Math.sin(a)*2.05});
  }
  cellPos.push({x:-3,y:4.3});
  for(let i=0;i<7;i++){const st=mk('cell',1.7);s10.add(st);cells10.push(st)}

  // 11: ten fat stickers, same layout as beat 1
  const s11=group();root.add(s11);
  const fat11=[],fatPos=[];
  for(let i=0;i<10;i++){
    const st=mk('fat',1.1);s11.add(st);fat11.push(st);
    const col=i%5,row=(i/5)|0;
    fatPos.push({x:-5.1+col*1.05,y:row?3.68:4.95});
  }

  const shots={
    6:(t,beat,p,W)=>{
      show(root,map.root,s6);map.set({river:1,route:1});
      const A={cx:3.2,cy:1,width:6.6,yaw:0,pitch:-26};
      const cam=easeCam(PREV6,mixCam(A,END6,p),t,beat.start);
      const Ww=W('water'),Wc=W('carbon');
      const sw=pop(t,Ww),sc=pop(t,Wc);
      qs.forEach((m,i)=>{const k=pop(t,beat.start+.1+i*.12)*(1-ss(0,.12,t-(i?Wc:Ww)));m.visible=k>.01;m.scale.setScalar(Math.max(1e-4,k));m.position.set(i?4.5:1.9,(i?.9:1.5)+.05*Math.sin(t*3+i),1.2)});
      water6.visible=sw>0;
      if(water6.visible)peg(water6,1.9,1.6,t,0,sw);
      co2_6.visible=sc>0;
      if(co2_6.visible)peg(co2_6,4.4,.6,t,1,sc);
      return {cam,labels:[
        {text:'water',x:1.9,y:1.6,z:2.0,at:Ww,dx:0,dy:-160},
        {text:'CO2',x:4.4,y:.6,z:2.0,at:Wc,dx:0,dy:-160}
      ]};
    },

    7:(t,beat,p,W)=>{
      show(root,map.root,s7);map.set({river:1,route:1,names:1});
      const A={cx:3.6,cy:0,width:8,yaw:0,pitch:-24};
      const cam=easeCam(END6,mixCam(A,END7,p),t,beat.start);
      const Ws=W('sweat'),Wp=W('pee'),Wb=W('breath');
      const ats=[Ws,Wp,Wb],names=['sweat','pee','breath'];
      const labels=[];
      for(let i=0;i<3;i++){
        const st=drops[i],at=ats[i],u=ss(at,at+.9,t),sc=pop(t,beat.start+.1+i*.1);
        st.visible=sc>0;
        if(st.visible){
          const a=dropFrom[i],b=dropTo[i];
          const x=lerp(a.x,b.x,u),y=lerp(a.y,b.y,u)+.08*Math.sin(t*3+i);
          peg(st,x,y,t,i,sc);
          st.position.z=1.2+.5*Math.sin(u*Math.PI);
        }
        labels.push({text:names[i],x:dropTo[i].x,y:dropTo[i].y,z:1.8,at,dx:-10,dy:-150});
      }
      return {cam,labels};
    },

    8:(t,beat,p,W)=>{
      show(root,map.root,s8);map.set({river:1,route:1,names:1});
      const Wo=W('only'),Wx=W('exit'),Wl=W('lungs');
      const u=ss(Wo,Wx,t);
      map.set({river:1,route:u,names:1});
      const des={cx:lerp(2.8,0,u),cy:lerp(.4,-4,u),width:lerp(7.7,6,u),yaw:0,pitch:lerp(-24,-26,u)};
      const cam=easeCam(END7,des,t,beat.start);
      for(let i=0;i<routeCo2.length;i++){
        const st=routeCo2[i],s=clamp(u-i*.06,0,1);
        const k=ss(0,.15,s),hx=1.9+(i%3)*1.1,hy=i<3?-.3:-1.1;st.visible=true;
        if(st.visible){
          const q=onPath(ROUTE,s);
          const ox=.16*Math.sin(i*2.1),oy=(i%2?.2:-.2);
          peg(st,lerp(hx,q.x+ox,k),lerp(hy,q.y+oy,k),t,i,1.15*pop(t,beat.start+.1+i*.05));
        }
      }
      const sl=pop(t,Wl);
      lungs8.visible=sl>0;
      if(lungs8.visible)peg(lungs8,0,-4.4,t,0,sl);
      return {cam,labels:[
        {text:'the exit',x:0,y:-4.4,z:2.2,at:Wx,dx:-190,dy:-330}
      ]};
    },

    9:(t,beat,p,W)=>{
      show(root,map.root,s9);map.set({river:1,route:1});
      const A={cx:.2,cy:-4,width:7,yaw:0,pitch:-26};
      const cam=easeCam(END8,mixCam(A,END9,p),t,beat.start);
      const Wb=W('breathe'),Wm=W('more');
      const sp=pop(t,beat.start+.05);
      person9.visible=sp>0;
      if(person9.visible)peg(person9,-1.6,-4.6,t,0,sp);
      const mouth={x:-1.15,y:-4.7};
      for(let i=0;i<8;i++){
        const st=breath[i],at=Wb+i*.15,u=ss(at,at+.65,t),sc=pop(t,at);
        st.visible=sc>0;
        if(st.visible){
          const tx=1.2+(i%3)*.75,ty=-2.5-(i%4)*.6;
          const x=lerp(mouth.x,tx,u),y=lerp(mouth.y,ty,u)+.35*Math.sin(u*Math.PI);
          peg(st,x,y,t,i+1,sc*lerp(.7,1,u));
          st.position.z=1.2+.5*Math.sin(u*Math.PI);
        }
      }
      return {cam,big:'8.4 KG',bigAt:Wm};
    },

    10:(t,beat,p,W)=>{
      show(root,map.root,s10);map.set({river:1,route:1});
      const A={cx:-3,cy:4.3,width:6,yaw:0,pitch:-28};
      const cam=easeCam(END9,mixCam(A,END10,p),t,beat.start);
      const Ws=W('shrink'),Ww=W('wait');
      const sh=ss(Ws,Ws+.5,t);
      const shrink=lerp(1,1/1.7,sh);
      for(let i=0;i<7;i++){
        const at=beat.start+.1+i*.05,sc=pop(t,at)*shrink;
        cells10[i].visible=sc>0;
        if(cells10[i].visible)peg(cells10[i],cellPos[i].x,cellPos[i].y,t,i,sc,.7);
      }
      return {cam,labels:[
        {text:'still here',x:-3,y:4.3,z:1.9,at:Ww,dx:0,dy:-160}
      ]};
    },

    11:(t,beat,p,W)=>{
      show(root,map.root,s11);map.set({river:1,route:1});
      const target={cx:-3,cy:4.3,width:7,yaw:0,pitch:-28};
      const cam=easeCam(END10,target,t,beat.start);
      const tEff=t>=beat.end-1e-4?0:t-beat.end;
      for(let i=0;i<10;i++){
        const st=fat11[i],b=fatPos[i],u=st.userData;
        const landAt=beat.start+i*.105;
        const lu=ss(landAt,landAt+.28,t);
        if(t<landAt){
          st.visible=false;
        }else if(lu>=1){
          st.rotation.z=0;
          peg(st,b.x,b.y,tEff,i,pop(t,landAt));
        }else{
          st.visible=true;
          st.position.set(
            b.x+(i%2?1:-1)*.35*(1-lu),
            b.y+4.2*(1-lu),
            1.2+2.2*(1-lu)
          );
          st.rotation.z=(i%2?1:-1)*(1-lu)*1.8;
          u.card.rotation.set(0,0,0);
          u.sh.visible=true;
          st.scale.setScalar(Math.max(1e-4,pop(t,landAt)*(1-.3*(1-lu))));
        }
      }
      return {cam,big:'10 KG',bigAt:beat.start};
    }
  };
  return {root,shots};
}
