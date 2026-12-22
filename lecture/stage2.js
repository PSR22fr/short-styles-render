import {start} from './base.js'; import CFG from './style.js'; import * as A from './shotsA.js'; import * as B from './shotsB.js';
const c=document.getElementById('c').getContext('2d'),S={...A.shots,...B.shots};
start(CFG,(t,b,p,W)=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.shadowColor='transparent';c.setLineDash([]);c.clearRect(0,0,1080,1920);c.save();const o=S[b.id](c,t,b,p,W);c.restore();return o});
