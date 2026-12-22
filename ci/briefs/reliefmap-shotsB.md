Write ONE file: shotsB.js (ES module, 130 to 230 lines). First read lib3.js and kit.js (finished models). export function build(){ ... return {root, shots}; } root = THREE.Group with everything, built once. shots = { beatNumber: (t,beat,p,W)=>({cam:{cx,cy,width,yaw,pitch}, big, bigAt, labels}) }.
- Each shot first calls show(root, ...the children this shot needs), then poses them.
- cam: the camera looks at (cx,cy,0); the visible frame is `width` units wide and 1.78*width high; yaw and pitch in degrees. Captions cover the area below cy-0.45*width. Always move the camera a little with lerp over p. When big is used keep the area above cy+0.55*width empty.
- t = absolute seconds, p = 0..1 inside the beat, W("word") = absolute second when that word is spoken (only words of this beat). pop(t,when) gives a 0 to 1 bouncy scale; ss(a,b,t) a smooth 0..1; scale never exactly 0 (use Math.max(1e-4,x)).
- labels: [{text,x,y,z,at,dx,dy}] the engine draws a tag with a line to that 3D point from second `at`; dx,dy = offset in pixels (default 0,-160). Only where told. No other text.
- Beat 11: the video loops, so the last frame of beat 11 must equal the first frame of beat 1. Read shotsA.js too, and copy the beat 1 layout code from it exactly.
LOOK: 3D map explainer: the body as a country on a physical relief map lying on a cobalt blueprint desk. No outlines on 3D parts. Stickers = flat pictures on card() with a thick white die-cut border (draw the shape first with a wide white stroke, then on top the picture), standing or floating just above the map with real shadows from small dark transparent ovals under them.
Spoken words and times:
6 (14.91-18.32s): That leaves two things: water, and carbon dioxide.
7 (18.32-21.2s): The water leaves as sweat, pee and breath.
8 (21.2-25.0s): But the carbon dioxide only has one big exit. Your lungs.
9 (25.0-27.78s): So out of ten kilos, you breathe out more than eight.
10 (27.78-31.87s): And the empty cells? They don't vanish. They shrink, and wait.
11 (31.87-33.49s): That's what happens when you
Shots:
Continuous camera flights over one map (river 1 always); start every beat by easing for .6 s from the previous beat's end camera (beat 5 ended at cx 3.2, cy 1.2, width 5.4, pitch -24). Pitch between -35 and -12, yaw small. Stickers pop in and hover at z 1.2 with a slight sway.
6: at MUSCLE RIDGE: water sticker size 2.2 at (1.9,1.6) at W("water"), co2 sticker size 2.6 at (4.4,.6) at W("carbon"); labels "water" and "CO2"; cam cx 3.2, cy 1, width 6.6 to 6.
7: water stickers (.9) leave the island in three directions to the sea on the right at W("sweat"), W("pee"), W("breath") with labels "sweat", "pee", "breath"; cam cx 3.6, cy 0, width 8.
8: route 0 to 1 from W("only") to W("exit"), camera follows it down to LUNG BAY, co2 stickers (.9) travel on it; lungs sticker size 3.2 at (0,-4.4) pops at W("lungs"), label "the exit" at W("exit"). End cam cx 0, cy -4, width 6.
9: LUNG BAY: person sticker size 3 at (-1.6,-4.6) breathing out: 8 co2 stickers fly from the mouth to the upper right one by one from W("breathe"); big '8.4 KG' bigAt W("more"). cam cx .2, cy -4, width 7.
10: FAT HILLS: 7 cell stickers size 1.7 in a hexagon at (-3,4.3) shrink to .6 at W("shrink") and stay, gentle sway; label "still here" at W("wait"); width 6 to 7.
11: exactly the picture of beat 1 (river 0 and route 0, cam cx -3, cy 4.3, width 7, pitch -28; for this beat reach that camera by p=.4 and hold): 10 fat stickers land back in the two rows of 5 one by one, all in place by p=.8, big '10 KG' bigAt beat.start; the last frame equals beat 1 at t=0.
IMPORTANT: do not draft or check code in your thinking; read the files named, then call the write tool straight away with a complete version. Write only that one file; do not edit others. No Math.random, no Date, no stored state between frames: every picture is a pure function of the arguments. No web, no other libraries. Never put words near the bottom: captions are added by the engine at y 1500.