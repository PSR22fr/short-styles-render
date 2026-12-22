Write ONE file: shotsA.js (ES module, 130 to 230 lines). First read lib3.js and kit.js (finished models). export function build(){ ... return {root, shots}; } root = THREE.Group with everything, built once. shots = { beatNumber: (t,beat,p,W)=>({cam:{cx,cy,width,yaw,pitch}, big, bigAt, labels}) }.
- Each shot first calls show(root, ...the children this shot needs), then poses them.
- cam: the camera looks at (cx,cy,0); the visible frame is `width` units wide and 1.78*width high; yaw and pitch in degrees. Captions cover the area below cy-0.45*width. Always move the camera a little with lerp over p. When big is used keep the area above cy+0.55*width empty.
- t = absolute seconds, p = 0..1 inside the beat, W("word") = absolute second when that word is spoken (only words of this beat). pop(t,when) gives a 0 to 1 bouncy scale; ss(a,b,t) a smooth 0..1; scale never exactly 0 (use Math.max(1e-4,x)).
- labels: [{text,x,y,z,at,dx,dy}] the engine draws a tag with a line to that 3D point from second `at`; dx,dy = offset in pixels (default 0,-160). Only where told. No other text.
- Beat 1: the video loops, so the last frame of beat 11 must equal the first frame of beat 1.
LOOK: Comic ink figures inside a painted 3D world. 3D sets: toon-shaded, black ink contour lines (the engine adds them), warm painted colours, a few hand-painted brush streak textures made with card(). Characters are FLAT 2D ink drawings on card() planes standing in the 3D set: thick black 14 px outlines, flat colours, noodle arms, big white eyes. Colours: orange, plum 0x6b3f7a, teal 0x2f8f8a, cream.
Spoken words and times:
1 (0-2.82s): Lose ten kilos of fat. Where does it go?
2 (2.82-5.76s): It doesn't turn into muscle. And you don't poop it out.
3 (5.76-9.3s): Your fat sits in cells like these, each one holding a drop of oil.
4 (9.3-12.07s): When you need energy, they let that fat out into your blood.
5 (12.07-14.91s): Your muscles burn it, using the oxygen you breathe in.
Shots:
Snappy: whip-in pushes, slight dutch feel through yaw (-10..10), squash and stretch on every landing.
1: room: dude 'stand' at (-1.4,0,0), 10 blobs piled (rows 4,3,2,1) at x 1.5, z .3, wobbling. From W("Where") blobs hop up and out one after another, dude 'shrug'. big '10 KG' bigAt 0. cam cx 0, cy 2.9, width 6.4 to 5.8.
2: room, only props: a big toon dumbbell at (0,2.4,1) popping, red X (two crossed boxes) at W("muscle"); at W("And") swapped for a toon toilet (cyl bowl, ring, box tank; 3 high) at (0,0,1), X at W("poop"). Use toilet3() and cross3() from lib3.js. cam cx 0, cy 2.4, width 5.4.
3: cave: 7 translucent plum bubbles (balls r 1, opacity .35) in a hexagon round (0,3.2,0), each with a blob inside; push width 7.5 to 5.2; at W("drop") the centre blob squashes and grins, label OIL.
4: cave: bubbles above at y 4.6 (scale .6), a red shiny half-pipe river (toon) along x at y .8 with red discs sliding right; from W("let") blobs jump down into it and surf right, face 'scared'. label BLOOD at W("blood"). cam cx 0, cy 2.8, width 7 to 6.4.
5: cave with the furnace at (0,0,0): burn 0 to 1 at W("burn"), blobs hop into the door from the left; pale blue balls O2 fly in from the right at W("oxygen"), label OXYGEN. cam cx 0, cy 2.6, width 6.6 to 5.6.
IMPORTANT: do not draft or check code in your thinking; read the files named, then call the write tool straight away with a complete version. Write only that one file; do not edit others. No Math.random, no Date, no stored state between frames: every picture is a pure function of the arguments. No web, no other libraries. Never put words near the bottom: captions are added by the engine at y 1500.