---
name: nj-interaction-timing
description: Use for NJ Studio Remotion demos where a pointer misses a moving control, a click sounds late, or several actions need to share camera motion and frame timing.
---

# Direct a UI interaction

1. Work from the repository root. Read engine/primitives/ui_choreography/contactTrack.ts and examples/hello-short/splice.tsx. Pick one visible consequence for each click.
2. Put the pointer and target inside the same transformed parent. Express both in parent pixels. Place the SVG tip at the target by subtracting its scaled hotspot. If the control also moves independently, track its local transform or hold its position through contact.
3. Set the arrival frames in examples/hello-short/splice.json. Leave time after dwell before the next arrival. Bend is signed lateral offset as a fraction of travel. Start near 0.15 for short moves. Check that the path avoids other controls.
4. Trigger button compression and the sound transient on arrival. The sweep in splice.py peaks 27 frames later during the shape change. When retiming the change, move the sweep too. Keep all sound tails inside the composition.
5. In examples/hello-short run npm run check and npm run splice. Inspect each contact at arrival minus two frames, arrival, and arrival plus four. Check that the tip touches the intended control before the response becomes visible. Listen once at normal speed and watch once muted.
6. For a loop, check the last-to-first join separately. The automated verifier tests adjacent frames inside the file. A clean numerical result cannot establish that a gesture reads correctly.
