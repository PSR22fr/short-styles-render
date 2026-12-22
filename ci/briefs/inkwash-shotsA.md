Write ONE file: shotsA.js (ES module, 130 to 230 lines). First read lib2.js and kit.js (finished drawing kit). export const shots = { beatNumber: (c,t,beat,p,W)=>{...} }.
- c = canvas context, page 1080x1920, already cleared. Start each shot with bg(c,t,beat.id) (or the backdrop named). Draw kit pictures with at(c,x,y,scale,rot,()=>fat(c,{t})).
- t = absolute seconds, beat.start, beat.end, p = 0..1 inside the beat, W("word") = absolute second when that word is spoken (only words of this beat).
- pop(t,when) gives a 0 to 1 bouncy scale; ss(a,b,t) a smooth 0..1. Keep pictures between y 200 and y 1400. Nothing may be frozen: slow zoom with cam(c,540,960,zoom,()=>{...}) or small movement, but no zoom at t=0.
- A shot may return {big:'text',bigAt:seconds} only where told: the engine shows that text at y 330.
- Beat 1: the video loops, so the last frame of beat 11 must equal the first frame of beat 1.
LOOK: Vintage ink-wash storybook in 2.5D. Palette: sepia #C9A26B, burnt ochre #B5651D, muted teal #3F6B69, crimson #A3302B, cream #F1E3C2, dark ink #2a1a10. Bold uneven ink outlines 9 px, watercolour fills (a flat fill plus 2 or 3 soft translucent blobs clipped inside). Every shot has THREE depth layers: background (painted sky, hills or room wall, soft), midground (the subject), foreground (big dark blurry silhouettes at the frame edges: grass, a lamp, a curtain, drawn with c.filter='blur(10px)').
Spoken words and times:
1 (0-2.82s): Lose ten kilos of fat. Where does it go?
2 (2.82-5.76s): It doesn't turn into muscle. And you don't poop it out.
3 (5.76-9.3s): Your fat sits in cells like these, each one holding a drop of oil.
4 (9.3-12.07s): When you need energy, they let that fat out into your blood.
5 (12.07-14.91s): Your muscles burn it, using the oxygen you breathe in.
Shots:
Always use layers() with px going slowly from -40 to 40 over the beat and zoom 1.0 to 1.1. Snow, lamp flicker or dust always move.
1: room. t=0: gent 'calm' at (330,1390), beside him a stack of 10 fat() like sacks (2 wide 5 high, scale .8) at x 780 on the floor y 1390. Return {big:'10 KG',bigAt:0}. From W("Where") sacks lift off and fade upward one by one, gent 'shock'.
2: room, crimson curtain in front. muscle() as a painting in an ornate gold frame at (540,760), a crimson brush cross at W("muscle"); at W("And") the framed picture is toilet(), cross at W("poop").
3: inside the body: dark crimson backdrop, 7 cells like glowing oil lamps round (540,800), glow pulsing; at W("drop") the centre one brightens and grows.
4: cells above at y 480; vessel() as a crimson river between painted banks at y 1120, front layer reeds; from W("let") golden drops fall in and float right.
5: a stone furnace built from muscle(): muscle() at (540,820) with flames behind and orange glow from W("burn"); pale blue swirls of air (spirals) blow in from the right from W("oxygen").
IMPORTANT: do not draft or check code in your thinking; read the files named, then call the write tool straight away with a complete version. Write only that one file; do not edit others. No Math.random, no Date, no stored state between frames: every picture is a pure function of the arguments. No web, no other libraries. Never put words near the bottom: captions are added by the engine at y 1500.