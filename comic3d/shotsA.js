import {mat,box,ball,cyl,group,show,clamp,lerp,ss,pop,toilet3,cross3} from './lib3.js';
import {buildDude,buildBlob,buildRoom,buildCave,buildFurnace} from './kit.js';

const put=(b,x,y,z,k,sq,face)=>{
  b.set({face,squash:sq});
  const s=Math.max(sq,1e-4);
  b.root.scale.set(k/Math.sqrt(s),k*s,1);
  b.root.position.set(x,y,z);
};
const hex=(cx,cy,r)=>[[cx,cy],...Array.from({length:6},(_,k)=>{
  const a=k*Math.PI/3+Math.PI/6;
  return [cx+Math.cos(a)*r,cy+Math.sin(a)*r];
})];

export function build(){
  const root=group();
  const room=buildRoom(); root.add(room.root);
  const cave=buildCave(); root.add(cave.root);
  const furnace=buildFurnace(); root.add(furnace.root);
  const dude=buildDude(); root.add(dude.root);

  const blobs=[];
  for(let i=0;i<10;i++){const b=buildBlob();blobs.push(b);root.add(b.root);}

  const bubbles=[];
  for(let i=0;i<7;i++){
    const b=ball(1,mat(0xffc4dc,{opacity:.38,rough:.12}));
    bubbles.push(b);root.add(b);
  }

  const dumbbell=group();
  const bar=cyl(.16,.16,2.2,mat(0x6f7a86,{metal:.6,rough:.3}),0,0,0);
  bar.rotation.z=Math.PI/2;dumbbell.add(bar);
  [-1,1].forEach(s=>{
    const w=cyl(.55,.55,.42,mat(0x2f8f8a),s*1.05,0,0);w.rotation.z=Math.PI/2;dumbbell.add(w);
    const c=cyl(.24,.24,.5,mat(0xf28c28),s*1.32,0,0);c.rotation.z=Math.PI/2;dumbbell.add(c);
  });
  root.add(dumbbell);

  const toilet=toilet3();toilet.position.set(0,0,1);root.add(toilet);
  const crossA=cross3(0xe53026,1.15),crossB=cross3(0xe53026,1.15);
  crossA.position.set(0,2.4,2.4);crossB.position.set(0,2.2,3.2);
  root.add(crossA,crossB);

  const riverG=group();
  const riverMat=mat(0xe53026,{rough:.12,glow:0x7a1018,glowI:.35});
  const discMat=mat(0xff5a3c,{rough:.1,glow:0xff3b22,glowI:.4});
  for(let k=0;k<8;k++){
    const phi=Math.PI+(k+.5)/8*Math.PI;
    const seg=box(12,.12,.3,riverMat,0,1.15+Math.sin(phi)*.55,Math.cos(phi)*.55);
    seg.rotation.x=Math.PI/2-phi;riverG.add(seg);
  }
  const discs=[];
  for(let i=0;i<6;i++){
    const d=cyl(.34,.34,.1,discMat,0,.98,.2);
    d.rotation.x=Math.PI/2;riverG.add(d);discs.push(d);
  }
  riverG.position.set(0,-.06,0);
  root.add(riverG);

  const o2=[];
  for(let i=0;i<8;i++){
    const o=ball(.22,mat(0xcfefff,{glow:0xa8e4ff,glowI:.9}));
    root.add(o);o2.push(o);
  }

  const rows=[4,3,2,1],pile=[];
  rows.forEach((n,row)=>{
    for(let j=0;j<n;j++)pile.push({x:1.5+(j-(n-1)/2)*.96,y:row*.62,z:.3+row*.04});
  });
  const hexPts=hex(0,3.2,2.05);

  const shots={
    1:(t,beat,p,W)=>{
      show(root,room.root,dude.root,...blobs.map(b=>b.root));
      const where=W('Where');
      const width=lerp(6.4,5.8,ss(0,.92,p))-.1*Math.sin(p*Math.PI);
      const cam={cx:lerp(-.12,.12,p),cy:lerp(2.98,2.86,p),width,yaw:lerp(-6,5,ss(0,1,p)),pitch:lerp(2,-1,p)};
      dude.root.position.set(-1.4,0,0);
      dude.set({pose:t>=where?'shrug':'stand',squash:1+.025*Math.sin(t*5)});
      const avail=Math.max(.5,beat.end-where);
      const gap=Math.max(.03,(avail-.42)/9);
      pile.forEach((q,i)=>{
        const b=blobs[i],start=where+(9-i)*gap,u=clamp((t-start)/.42,0,1);
        const wob=1+.07*Math.sin(t*7.5+i*1.9);
        if(u<=0){
          put(b,q.x,q.y+.035*Math.sin(t*7+i*1.9),q.z,.82,wob,'grin');
        }else{
          const dir=q.x>1.5?1:q.x<1.5?-1:(i%2?1:-1);
          const sq=1+.35*Math.sin(u*Math.PI);
          const k=.82*Math.max(1e-4,1-ss(.82,1,u));
          put(b,q.x+dir*(2.8*u+1.2*u*u),q.y+Math.sin(u*Math.PI)*1.35+.7*u,q.z+.3*u,k,sq,'grin');
        }
      });
      return {cam,big:'10 KG',bigAt:0,labels:[]};
    },

    2:(t,beat,p,W)=>{
      const swapped=t>=W('And');
      show(root,room.root,...(swapped?[toilet,crossB]:[dumbbell,crossA]));
      const cam={cx:lerp(-.1,.1,p),cy:lerp(2.46,2.36,p),width:5.4,yaw:lerp(-5,4,ss(0,1,p)),pitch:lerp(1,-1,p)};
      if(!swapped){
        const s=Math.max(1e-4,pop(t,beat.start,.35))*(1+.04*Math.sin(t*9));
        dumbbell.position.set(0,2.4+.12*Math.sin(t*4),1);
        dumbbell.scale.setScalar(s);
        dumbbell.rotation.z=.08*Math.sin(t*5);
        dumbbell.rotation.y=.12*Math.sin(t*4);
        const xa=Math.max(1e-4,pop(t,W('muscle'),.24));
        crossA.scale.setScalar(xa);
        crossA.rotation.z=.06*Math.sin(t*7);
      }else{
        const st=Math.max(1e-4,pop(t,W('And'),.3));
        toilet.position.set(0,0,1);
        toilet.scale.setScalar(1.18*st);
        toilet.rotation.y=.05*Math.sin(t*3);
        const xb=Math.max(1e-4,pop(t,W('poop'),.24));
        crossB.scale.setScalar(xb);
        crossB.rotation.z=-.06*Math.sin(t*7);
      }
      return {cam,labels:[]};
    },

    3:(t,beat,p,W)=>{
      show(root,cave.root,...bubbles,...blobs.slice(0,7).map(b=>b.root));
      const drop=W('drop');
      const cam={cx:lerp(-.1,.1,p),cy:lerp(3.28,3.1,p),width:lerp(7.5,5.2,ss(0,.95,p)),yaw:lerp(-8,7,ss(0,1,p)),pitch:lerp(2,-2,p)};
      hexPts.forEach((q,i)=>{
        const by=q[1]+.08*Math.sin(t*2.4+i*1.2);
        bubbles[i].position.set(q[0],by,0);
        bubbles[i].scale.setScalar(1+.04*Math.sin(t*3+i*1.3));
        const b=blobs[i],dt=t-drop;
        let sq=1+.06*Math.sin(t*5+i*1.4);
        let face='grin';
        if(i===0){
          face=dt>=0?'grin':'sleep';
          if(dt>=0)sq-=.32*Math.sin(Math.min(1,dt/.3)*Math.PI);
        }else if(i%2===0)face='sleep';
        put(b,q[0],by-.62,.02,1.0,sq,face);
      });
      return {cam,labels:[{text:'OIL',x:0,y:3.2,z:1.05,at:drop,dx:140,dy:-180}]};
    },

    4:(t,beat,p,W)=>{
      show(root,cave.root,...bubbles,...blobs.slice(0,7).map(b=>b.root),riverG);
      const letW=W('let');
      const cam={cx:lerp(-.15,.15,p),cy:lerp(2.9,2.7,p),width:lerp(7,6.4,ss(0,.95,p)),yaw:lerp(-7,6,ss(0,1,p)),pitch:lerp(2,-1,p)};
      riverG.position.set(0,-.06,0);
      discs.forEach((d,i)=>{
        d.position.x=((t*1.15+i*1.05)%6.4)-3.2;
        d.position.y=.98+.03*Math.sin(t*5+i);
        d.position.z=.2;
      });
      bubbles.forEach((bub,i)=>{
        const bx=(i-3)*.96,bz=.1+(i%2)*.12;
        const by=4.6+.12*Math.sin(t*1.3+i*1.1);
        bub.position.set(bx,by,bz);
        bub.scale.setScalar(.6*(1+.03*Math.sin(t*2.6+i*1.7)));
        const b=blobs[i],start=letW+i*.11,dur=.55,u=clamp((t-start)/dur,0,1);
        if(u<=0){
          put(b,bx,by-.36,bz+.05,.55,1+.05*Math.sin(t*4+i*1.5),'sleep');
        }else{
          const landX=-2.1+i*.7,dt=t-(start+dur);
          if(u<1){
            const sq=1+.25*Math.sin(u*Math.PI);
            put(b,lerp(bx,landX,u),lerp(by-.36,1.0,u)+Math.sin(u*Math.PI)*.9,lerp(bz+.05,.38,u),lerp(.55,.66,u),sq,'scared');
          }else{
            const sq=1+.08*Math.sin(t*9+i*1.3)-.35*Math.sin(Math.min(1,dt/.22)*Math.PI);
            put(b,landX+1.15*dt,1.0+.06*Math.sin(t*9+i),.38,.66,sq,'scared');
          }
        }
      });
      return {cam,labels:[{text:'BLOOD',x:0,y:1.05,z:.75,at:W('blood'),dx:-30,dy:-190}]};
    },

    5:(t,beat,p,W)=>{
      show(root,cave.root,furnace.root,...blobs.slice(0,6).map(b=>b.root),...o2);
      const burnW=W('burn'),oxW=W('oxygen');
      const burn=ss(burnW,burnW+.55,t);
      furnace.set({burn,t});
      const cam={cx:lerp(-.1,.1,p),cy:lerp(2.72,2.5,p),width:lerp(6.6,5.6,ss(0,.95,p)),yaw:lerp(-6,5,ss(0,1,p)),pitch:lerp(2,-2,p)};
      for(let i=0;i<6;i++){
        const b=blobs[i],sx=-4.8+i*.5,sy=.3+(i%2)*.15,sz=.3;
        const start=burnW+i*.11,dur=.58,u=clamp((t-start)/dur,0,1);
        if(u<=0){
          put(b,sx,sy+.04*Math.sin(t*6+i*1.7),sz,.62,1+.07*Math.sin(t*6.5+i*1.5),'grin');
        }else{
          const sq=1+.28*Math.sin(u*Math.PI)-.3*ss(.82,1,u);
          const k=.62*Math.max(1e-4,1-ss(.78,1,u));
          put(b,lerp(sx,.25,u),lerp(sy,1.55,u)+Math.sin(u*Math.PI)*.85,lerp(sz,1.4,u),k,sq,'scared');
        }
      }
      o2.forEach((o,i)=>{
        const sx=4.6+(i%3)*.3,sy=1.8+(i%4)*.45,sz=.6+(i%2)*.3;
        const start=oxW+i*.07,dur=.7,u=clamp((t-start)/dur,0,1);
        if(t<start){
          o.position.set(sx,sy,sz);o.scale.setScalar(1e-4);
        }else{
          o.position.set(lerp(sx,.25,u),lerp(sy,1.95,u)+Math.sin(u*Math.PI)*.25,lerp(sz,1.4,u));
          const sc=Math.max(1e-4,pop(t,start,.16)*(1-ss(.8,1,u)));
          o.scale.setScalar(sc);
        }
      });
      return {cam,labels:[{text:'OXYGEN',x:.25,y:2.0,z:1.5,at:oxW,dx:190,dy:-190}]};
    }
  };

  return {root,shots};
}
