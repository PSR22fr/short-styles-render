Write ONE file: shotsB.js (ES module, 130 to 230 lines). First read lib2.js and kit.js (finished drawing kit). export const shots = { beatNumber: (c,t,beat,p,W)=>{...} }.
- c = canvas context, page 1080x1920, already cleared. Start each shot with bg(c,t,beat.id) (or the backdrop named). Draw kit pictures with at(c,x,y,scale,rot,()=>fat(c,{t})).
- t = absolute seconds, beat.start, beat.end, p = 0..1 inside the beat, W("word") = absolute second when that word is spoken (only words of this beat).
- pop(t,when) gives a 0 to 1 bouncy scale; ss(a,b,t) a smooth 0..1. Keep pictures between y 200 and y 1400. Nothing may be frozen: slow zoom with cam(c,540,960,zoom,()=>{...}) or small movement, but no zoom at t=0.
- A shot may return {big:'text',bigAt:seconds} only where told: the engine shows that text at y 330.
- Beat 11: the video loops, so the last frame of beat 11 must equal the first frame of beat 1. Read shotsA.js too, and copy the beat 1 layout code from it exactly.
LOOK: Vintage ink-wash storybook in 2.5D. Palette: sepia #C9A26B, burnt ochre #B5651D, muted teal #3F6B69, crimson #A3302B, cream #F1E3C2, dark ink #2a1a10. Bold uneven ink outlines 9 px, watercolour fills (a flat fill plus 2 or 3 soft translucent blobs clipped inside). Every shot has THREE depth layers: background (painted sky, hills or room wall, soft), midground (the subject), foreground (big dark blurry silhouettes at the frame edges: grass, a lamp, a curtain, drawn with c.filter='blur(10px)').
Spoken words and times:
6 (14.91-18.32s): That leaves two things: water, and carbon dioxide.
7 (18.32-21.2s): The water leaves as sweat, pee and breath.
8 (21.2-25.0s): But the carbon dioxide only has one big exit. Your lungs.
9 (25.0-27.78s): So out of ten kilos, you breathe out more than eight.
10 (27.78-31.87s): And the empty cells? They don't vanish. They shrink, and wait.
11 (31.87-33.49s): That's what happens when you
Shots:
Always use layers() with px going slowly from -40 to 40 over the beat and zoom 1.0 to 1.1. Snow, lamp flicker or dust always move.
6: room table (dark wood top at y 1120): two glass bell jars at x 310 and 770 from the start, empty with a faint mist; water() scale 1.7 appears in the left at W("water"), co2() scale 1.3 in the right at W("carbon"); small cream paper tags "WATER" and "CO2" hang on them.
7: night. person() at (540,820) with blue drops: forehead at W("sweat"), lower belly at W("pee"), and mist from the mouth at W("breath").
8: night. person() with zoom up to 1.3, lungs glowing 0 to 1 from W("only"); smoke-like mist with small co2() in it rises from the mouth to the top right; from W("lungs") the lungs pulse.
9: night. gent 'blow' at (330,1390) breathing out a huge cream mist cloud to the upper right that grows from W("breathe"); the 10 sacks at x 800 turn to mist one by one until 2 are left. Return {big:'8.4 KG',bigAt:W("more")}.
10: the oil lamp cells again, dark crimson: flames and fill go 1 to .15 at W("shrink"), light dims, but the cells stay; at W("wait") one faint flicker.
11: exactly the picture of beat 1 (room, gent calm, px -40, zoom 1, big '10 KG' at bigAt beat.start) with sacks settling back one by one, all in place by p=.8 so the last frame equals beat 1 at t=0. For this beat keep px=-40 and zoom=1 fixed.
IMPORTANT: do not draft or check code in your thinking; read the files named, then call the write tool straight away with a complete version. Write only that one file; do not edit others. No Math.random, no Date, no stored state between frames: every picture is a pure function of the arguments. No web, no other libraries. Never put words near the bottom: captions are added by the engine at y 1500.