Write ONE file: shotsB.js (ES module, 130 to 230 lines). First read lib3.js and kit.js (finished models). export function build(){ ... return {root, shots}; } root = THREE.Group with everything, built once. shots = { beatNumber: (t,beat,p,W)=>({cam:{cx,cy,width,yaw,pitch}, big, bigAt, labels}) }.
- Each shot first calls show(root, ...the children this shot needs), then poses them.
- cam: the camera looks at (cx,cy,0); the visible frame is `width` units wide and 1.78*width high; yaw and pitch in degrees. Captions cover the area below cy-0.45*width. Always move the camera a little with lerp over p. When big is used keep the area above cy+0.55*width empty.
- t = absolute seconds, p = 0..1 inside the beat, W("word") = absolute second when that word is spoken (only words of this beat). pop(t,when) gives a 0 to 1 bouncy scale; ss(a,b,t) a smooth 0..1; scale never exactly 0 (use Math.max(1e-4,x)).
- labels: [{text,x,y,z,at,dx,dy}] the engine draws a tag with a line to that 3D point from second `at`; dx,dy = offset in pixels (default 0,-160). Only where told. No other text.
- Beat 11: the video loops, so the last frame of beat 11 must equal the first frame of beat 1. Read shotsA.js too, and copy the beat 1 layout code from it exactly.
LOOK: Comic ink figures inside a painted 3D world. 3D sets: toon-shaded, black ink contour lines (the engine adds them), warm painted colours, a few hand-painted brush streak textures made with card(). Characters are FLAT 2D ink drawings on card() planes standing in the 3D set: thick black 14 px outlines, flat colours, noodle arms, big white eyes. Colours: orange, plum 0x6b3f7a, teal 0x2f8f8a, cream.
Spoken words and times:
6 (14.91-18.32s): That leaves two things: water, and carbon dioxide.
7 (18.32-21.2s): The water leaves as sweat, pee and breath.
8 (21.2-25.0s): But the carbon dioxide only has one big exit. Your lungs.
9 (25.0-27.78s): So out of ten kilos, you breathe out more than eight.
10 (27.78-31.87s): And the empty cells? They don't vanish. They shrink, and wait.
11 (31.87-33.49s): That's what happens when you
Shots:
Snappy: whip-in pushes, slight dutch feel through yaw (-10..10), squash and stretch on every landing.
6: room: a small round table (top y 1.6) with two silver dish covers (half balls) at x -1.3 and 1.3 from the start; at W("water") the left lid flies up: a blue water drop character (flat card with eyes, 1.3 high), at W("carbon") the right lid: a grey CO2 cloud character (card, 1.6 wide). labels WATER and CO2. cam cx 0, cy 2.4, width 5.6 to 5.
7: room: dude 'shock' at (0,0,0) with blue toon drops flying from the head at W("sweat"), at W("pee") from low down with label PEE, at W("breath") from the mouth; labels SWEAT, PEE, BREATH one at a time (use at, and only return the current one). cam cy 3, width 5.4 to 5.
8: cave: two big pink toon lungs (lung3(-1) at x -1.1 and lung3(1) at x 1.1 from lib3.js, scale 1.1) with a windpipe tube going up, breathing (scale); 14 small CO2 cloud cards stream from the lungs up the pipe and out of the top from W("only"); label LUNGS at W("lungs"). cam cx 0, cy 3.4, width 7 to 5.8.
9: room: dude 'blow' at (-1.4,0,0), blobs pile as in beat 1; from W("breathe") 8 of them turn into grey cloud cards and fly up right; big '8.4 KG' bigAt W("more"). cam cx 0, cy 2.9, width 6.4.
10: cave: the 7 bubbles with blobs: from W("shrink") blobs shrink to .4 with face 'sleep'; bubbles stay the same; at W("wait") one opens its eyes ('grin'). cam cy 3.2, width 5.2 to 6.
11: exactly the picture of beat 1 (dude 'stand', cam cx 0, cy 2.9, width 6.4, yaw as at the start of beat 1): blobs drop back into the pile with squash, all in place by p=.8, big '10 KG' bigAt beat.start; the last frame equals beat 1 at t=0.
IMPORTANT: do not draft or check code in your thinking; read the files named, then call the write tool straight away with a complete version. Write only that one file; do not edit others. No Math.random, no Date, no stored state between frames: every picture is a pure function of the arguments. No web, no other libraries. Never put words near the bottom: captions are added by the engine at y 1500.