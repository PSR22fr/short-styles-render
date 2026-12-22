// shared helpers (time, easing, captions, big text, paper grain)
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), lerp=(a,b,u)=>a+(b-a)*u, TAU=Math.PI*2;
export const ss=(a,b,x)=>{const u=clamp((x-a)/((b-a)||1e-6),0,1);return u*u*(3-2*u)};
export const pop=(t,at,d=.28)=>{const u=clamp((t-at)/d,0,1);return u<=0?0:u<.6?1.12*Math.sin(u/.6*Math.PI/2):1.12-.12*ss(.6,1,u)};
export const rnd=(n)=>{let x=Math.imul((n|0)+0x6D2B79F5,0x9E3779B1);x^=x>>>15;x=Math.imul(x,0x85EBCA6B);x^=x>>>13;return((x>>>0)%100000)/100000};
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
function groups(ws,max){const g=[];let c=[];for(const w of ws){c.push(w);if(c.length>=max||/[.?!:,]$/.test(w.w)){g.push(c);c=[]}}if(c.length)g.push(c);return g}
export async function start(CFG,draw){
  window.ready=false; await document.fonts.ready;
  const T=await(await fetch('./timings.json')).json(),cap=document.getElementById('caption'),big=document.getElementById('big'),gr=document.getElementById('grain');
  if(CFG.grain){const k=document.createElement('canvas');k.width=k.height=256;const x=k.getContext('2d'),d=x.createImageData(256,256);for(let i=0;i<65536;i++){const v=110+rnd(i)*90;d.data.set([v,v,v,255],i*4)}x.putImageData(d,0,0);gr.style.background=`url(${k.toDataURL()})`;gr.style.opacity=CFG.grain;gr.style.mixBlendMode=CFG.grainBlend||'overlay'}
  window.setTime=time=>{
    const t=clamp(time,0,T.duration),b=T.beats.find(b=>t>=b.start&&t<b.end)||T.beats.at(-1),p=clamp((t-b.start)/(b.end-b.start),0,1);
    const W=n=>{const w=b.words.find(w=>norm(w.w)===norm(n));if(!w)console.error('no word "'+n+'" in beat '+b.id);return w?w.s:b.start};
    const o=draw(t,b,p,W)||{};
    if(CFG.grain)gr.style.backgroundPosition=`${Math.floor(t*12)*57%256}px ${Math.floor(t*12)*91%256}px`;
    const wob=document.getElementById('wobt');if(wob)wob.setAttribute('seed',1+Math.floor(t*(CFG.boil||5))%4);
    const at=o.bigAt??b.start,u=o.big&&t>=at?(at<=.01?1:pop(t,at)):0; big.style.display=u>0?'block':'none';big.textContent=o.big||'';big.style.transform=`translate(-50%,-50%) rotate(${CFG.bigRot||0}deg) scale(${u})`;
    let g=null;for(const x of groups(b.words,CFG.capWords||3))if(t>=x[0].s)g=x;
    cap.style.display=g?'block':'none';
    if(g){cap.innerHTML='<span class="line">'+g.map(w=>`<span class="word${t>=w.s&&t<w.e?' on':''}">${w.w.replace(/[.,:]+$/,'')}</span>`).join(' ')+'</span>';
      cap.style.fontSize=CFG.capSize+'px';const n=cap.firstElementChild.offsetWidth;if(n>960)cap.style.fontSize=CFG.capSize*960/n+'px'}
    window.ready=true};
  window.setTime(0);
}
