Write ONE file: shotsB.js (ES module, 130 to 230 lines). First read lib2.js and kit.js (finished drawing kit). export const shots = { beatNumber: (c,t,beat,p,W)=>{...} }.
- c = canvas context, page 1080x1920, already cleared. Start each shot with bg(c,t,beat.id) (or the backdrop named). Draw kit pictures with at(c,x,y,scale,rot,()=>fat(c,{t})).
- t = absolute seconds, beat.start, beat.end, p = 0..1 inside the beat, W("word") = absolute second when that word is spoken (only words of this beat).
- pop(t,when) gives a 0 to 1 bouncy scale; ss(a,b,t) a smooth 0..1. Keep pictures between y 200 and y 1400. Nothing may be frozen: slow zoom with cam(c,540,960,zoom,()=>{...}) or small movement, but no zoom at t=0.
- A shot may return {big:'text',bigAt:seconds} only where told: the engine shows that text at y 330.
- Beat 11: the video loops, so the last frame of beat 11 must equal the first frame of beat 1. Read shotsA.js too, and copy the beat 1 layout code from it exactly.
LOOK: Editorial paper collage. Background warm cream paper #EFE8DA with a few very faint newsprint columns (thin grey lines) and one big flat colour paper shape per scene (muted red #C4452F, teal #2E7F7C, or slate #28323C). Objects are CUT PAPER: flat colours, a 14 px off-white (#FBF8F0) cut edge around the outside, soft drop shadow via shadow(), and halftone dots (a clipped grid of small darker circles, 14 px apart) on their lower half. Yellow highlighter #F5D800. Headlines Georgia bold charcoal #1d1d1b, data Arial.
Spoken words and times:
6 (14.91-18.32s): That leaves two things: water, and carbon dioxide.
7 (18.32-21.2s): The water leaves as sweat, pee and breath.
8 (21.2-25.0s): But the carbon dioxide only has one big exit. Your lungs.
9 (25.0-27.78s): So out of ten kilos, you breathe out more than eight.
10 (27.78-31.87s): And the empty cells? They don't vanish. They shrink, and wait.
11 (31.87-33.49s): That's what happens when you
Shots:
Objects slide or drop in with a small overshoot (pop) like paper being placed, tiny stepped wobble.
6: page split in two halves from the start: left teal, right slate (y 420 to 1360) and headline "TWO THINGS LEFT" at y 300 swiping at W("two"); water() scale 1.9 on the left at W("water"), co2() scale 1.5 on the right at W("carbon"), with strips WATER and CARBON DIOXIDE (smaller) under them.
7: person() at (540,820) on a red paper circle; blue paper drops at the forehead at W("sweat"), lower belly at W("pee"), mouth at W("breath"), with small strips "sweat", "pee", "breath" to alternate sides.
8: person() zoom from 1 to 1.3 at the chest, lungs 1, small co2() cut-outs travel from the lungs out of the mouth on a dashed line from W("only"); headline "ONE BIG EXIT" at y 300 swiped at W("exit").
9: data page: headline "WHERE 10 KG GOES" at y 300; one tall stacked bar 300 wide from y 430 to 1330 at x 330: grows from the bottom from W("breathe"): 16 percent blue at the bottom, 84 percent slate above; at W("more") the big number "8.4 kg" size 130 with "breathed out" at x 760 beside the top part and "1.6 kg" size 80 with "water" beside the bottom part. source() "Source: Meerman & Brown, BMJ, 2014" at (540,1395).
10: cells on teal circle, fill 1 to .15 at W("shrink"); strip "same number of cells" at y 330 at W("vanish"); at W("wait") the cells sway gently.
11: exactly the picture of beat 1 (headline fully swiped, teal circle) with the pieces placed back one by one, all in place by p=.8 so the last frame equals beat 1 at t=0.
IMPORTANT: do not draft or check code in your thinking; read the files named, then call the write tool straight away with a complete version. Write only that one file; do not edit others. No Math.random, no Date, no stored state between frames: every picture is a pure function of the arguments. No web, no other libraries. Never put words near the bottom: captions are added by the engine at y 1500.