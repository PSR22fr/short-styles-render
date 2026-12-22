Write ONE file: shotsA.js (ES module, 130 to 230 lines). First read lib3.js and kit.js (finished models). export function build(){ ... return {root, shots}; } root = THREE.Group with everything, built once. shots = { beatNumber: (t,beat,p,W)=>({cam:{cx,cy,width,yaw,pitch}, big, bigAt, labels}) }.
- Each shot first calls show(root, ...the children this shot needs), then poses them.
- cam: the camera looks at (cx,cy,0); the visible frame is `width` units wide and 1.78*width high; yaw and pitch in degrees. Captions cover the area below cy-0.45*width. Always move the camera a little with lerp over p. When big is used keep the area above cy+0.55*width empty.
- t = absolute seconds, p = 0..1 inside the beat, W("word") = absolute second when that word is spoken (only words of this beat). pop(t,when) gives a 0 to 1 bouncy scale; ss(a,b,t) a smooth 0..1; scale never exactly 0 (use Math.max(1e-4,x)).
- labels: [{text,x,y,z,at,dx,dy}] the engine draws a tag with a line to that 3D point from second `at`; dx,dy = offset in pixels (default 0,-160). Only where told. No other text.
- Beat 1: the video loops, so the last frame of beat 11 must equal the first frame of beat 1.
LOOK: 3D map explainer: the body as a country on a physical relief map lying on a cobalt blueprint desk. No outlines on 3D parts. Stickers = flat pictures on card() with a thick white die-cut border (draw the shape first with a wide white stroke, then on top the picture), standing or floating just above the map with real shadows from small dark transparent ovals under them.
Spoken words and times:
1 (0-2.82s): Lose ten kilos of fat. Where does it go?
2 (2.82-5.76s): It doesn't turn into muscle. And you don't poop it out.
3 (5.76-9.3s): Your fat sits in cells like these, each one holding a drop of oil.
4 (9.3-12.07s): When you need energy, they let that fat out into your blood.
5 (12.07-14.91s): Your muscles burn it, using the oxygen you breathe in.
Shots:
Continuous camera flights over one map; start every beat by easing for .6 s from the previous beat's end camera. Pitch between -35 and -12 (camera below, looking up the map like tilted on a desk), yaw small. Stickers pop in and hover at z 1.2 with a slight sway.
1: t=0 lit and moving: cam on FAT HILLS cx -3, cy 4.3, width 7 to 6, pitch -28; 10 fat stickers (size 1.1) standing in two rows of 5 across the hills; from W("Where") they fly away one by one in different directions. big '10 KG' bigAt 0.
2: cam to cx 3.2, cy 1.2, width 6: arm sticker size 3 there, stamp WRONG at W("muscle") slamming in (scale 1.8 to 1); at W("And") fly to the sea at (4,-6), toilet sticker size 3, stamp WRONG at W("poop").
3: back to FAT HILLS: 7 cell stickers size 1.7 in a hexagon; width 7.5 to 5; at W("drop") the centre one grows 1.3; label "oil" at W("oil").
4: river 0 to 1 from W("let") to W("blood"), camera follows its head from FAT to MUSCLE, width 6, small fat stickers (.7) riding along it; label "blood" at W("blood").
5: MUSCLE RIDGE: arm sticker size 2.6, flame stickers around it from W("burn") flickering in scale, o2 stickers fly in from the right at W("oxygen"); cam cx 3.2, cy 1.2, width 6.4 to 5.4, river 1.
IMPORTANT: do not draft or check code in your thinking; read the files named, then call the write tool straight away with a complete version. Write only that one file; do not edit others. No Math.random, no Date, no stored state between frames: every picture is a pure function of the arguments. No web, no other libraries. Never put words near the bottom: captions are added by the engine at y 1500.