Write ONE file: shotsA.js (ES module, 130 to 230 lines). First read lib2.js and kit.js (finished drawing kit). export const shots = { beatNumber: (c,t,beat,p,W)=>{...} }.
- c = canvas context, page 1080x1920, already cleared. Start each shot with bg(c,t,beat.id) (or the backdrop named). Draw kit pictures with at(c,x,y,scale,rot,()=>fat(c,{t})).
- t = absolute seconds, beat.start, beat.end, p = 0..1 inside the beat, W("word") = absolute second when that word is spoken (only words of this beat).
- pop(t,when) gives a 0 to 1 bouncy scale; ss(a,b,t) a smooth 0..1. Keep pictures between y 200 and y 1400. Nothing may be frozen: slow zoom with cam(c,540,960,zoom,()=>{...}) or small movement, but no zoom at t=0.
- A shot may return {big:'text',bigAt:seconds} only where told: the engine shows that text at y 330.
- Beat 1: the video loops, so the last frame of beat 11 must equal the first frame of beat 1.
LOOK: Editorial paper collage. Background warm cream paper #EFE8DA with a few very faint newsprint columns (thin grey lines) and one big flat colour paper shape per scene (muted red #C4452F, teal #2E7F7C, or slate #28323C). Objects are CUT PAPER: flat colours, a 14 px off-white (#FBF8F0) cut edge around the outside, soft drop shadow via shadow(), and halftone dots (a clipped grid of small darker circles, 14 px apart) on their lower half. Yellow highlighter #F5D800. Headlines Georgia bold charcoal #1d1d1b, data Arial.
Spoken words and times:
1 (0-2.82s): Lose ten kilos of fat. Where does it go?
2 (2.82-5.76s): It doesn't turn into muscle. And you don't poop it out.
3 (5.76-9.3s): Your fat sits in cells like these, each one holding a drop of oil.
4 (9.3-12.07s): When you need energy, they let that fat out into your blood.
5 (12.07-14.91s): Your muscles burn it, using the oxygen you breathe in.
Shots:
Objects slide or drop in with a small overshoot (pop) like paper being placed, tiny stepped wobble.
1: t=0 complete: teal paper circle radius 430 at (540,860), a stack of 10 fat() (2 wide, 5 high) on it, headline "10 KG OF FAT" at y 330 size 110 fully swiped. From W("Where") pieces slide off to all sides one by one leaving a white cut-out outline.
2: red paper rectangle. muscle() at (540,560) with strip "Turns into muscle?" at y 300, cross at W("muscle"). At W("And") toilet() at (540,1060) scale .75 with strip "You poop it out?" at y 1330 , cross at W("poop"). Both stay.
3: slate circle; 7 cells placed one by one in the first second round (540,840); at W("drop") strip "a drop of oil" at y 330 with a thin line to the centre cell.
4: cells group scale .6 at y 480; vessel() as a long torn red paper band at y 1080; from W("let") yellow paper drops move along dashed curves into the band and right. strip "blood" at (220,1330) at W("blood").
5: teal rectangle; muscle() scale 1.15 at (540,820); paper flames behind it from W("burn") (stepped flicker); from W("oxygen") blue paper circles "O2" slide in from the right; headline "FUEL + OXYGEN" at y 330 swiped at W("oxygen").
IMPORTANT: do not draft or check code in your thinking; read the files named, then call the write tool straight away with a complete version. Write only that one file; do not edit others. No Math.random, no Date, no stored state between frames: every picture is a pure function of the arguments. No web, no other libraries. Never put words near the bottom: captions are added by the engine at y 1500.