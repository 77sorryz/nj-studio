---
name: nj-motion-direction
description: Direct graphic stories, launch films, and vertical Shorts around one clear visual action using two-clock 60fps timing, the 2-second mute test, and clean cut handoffs.
---

# NJ Motion Direction

Direct every NJ Studio film so a stranger understands what changed in the first two seconds, even on mute.

## Core Principles

1. **The 2-Second Mute Test**: Pause the rough cut at frame 120 (`2.0s` at `60fps`). Ask: *What could a stranger say this video is about with sound off?* If the answer is vague, move the concrete action onto frame 0.
2. **The Caption Test**: Hide all editorial headlines and play the motion. If you could swap the caption onto an unrelated clip without breaking anything, the typography has no active job. Let the word *do* something (part around a visual, hold its baseline while context changes, or turn into the next scene's anchor).
3. **One Hero Action Per Beat**: Pick a single strong verb per beat (slice, reveal, lock, compare, count). Repeating the same pop or bounce on every noun flattens the rhythm.
4. **Cut the Repeat**: Stop at the first frame that proves the behavior. Play the next two seconds twice. If it does not teach, compare, or deepen the point, cut sooner.
5. **Change Meaning in Place**: Keep the subject, unit, or baseline anchored while the surrounding state updates. Readers track stationary anchors effortlessly.

## Two-Clock Timing Grid (60 fps)

Run the **reading clock** slower than the **motion clock**. Hold short phrases readable for `0.9s to 1.6s` (`54 to 96 frames`) while a transition, highlight, or secondary element moves cleanly outside the reading zone.

| Frame Offset (from contact) | Action |
| --- | --- |
| `-18 to -7` | Primary line already readable; incoming object accelerates toward contact. |
| `-6 to -1` | Space opens around the anchor; text stays sharp; play audio pickup. |
| `0 to +4` | Contact swaps foreground and ground (hard cut or crisp mask reveal). |
| `+5 to +14` | Incoming element decelerates into its final baseline using `silkyOut`. |
| `+15 onward` | Protect the landed result; secondary UI finishes at the edge. |

## Sentence Across Shots

| Narrative Pattern | Before the Cut | At the Cut | After the Cut |
| --- | --- | --- | --- |
| Choice / Poll | Two options share one baseline | Shift focus once to the chosen option | Move the chosen word into the real result |
| Number / Stat | Hold quantity and unit together | Change only the changing digits | Drop supporting words so the count owns the frame |
| Many to One | Query stays sharp; matches gather | Fast cuts around the single match | Selected item opens to prove the claim |
| One to Many | Edited word stays sharp in place | Surrounding layout swaps or scales | Show the updated word propagating across targets |

## Depth Without Clutter

- Separate **foreground**, **reading plane**, and **background** using clean overlap, cropping, and subtle parallax.
- Before shipping any effect (light leak, blur duplicate, decorative geometry), swap in an unrelated product in your head. If the effect still works unchanged, replace it with a simpler cut tied to the real content.

## Pre-Export 3-Pass Review

1. **Silent pass**: Can you name the subject and what changed?
2. **Audio-only pass**: Does the soundtrack have a clear setup, change, and landing?
3. **Phone-width pass**: Inspect the frame of maximum overlap and the first settled frame right after it.

## Attribution

Principles adapted for NJ Studio's Remotion, Whisper, and 60fps vertical-video workflow with inspiration from the MIT-licensed [`Leonxlnx/cinetic`](https://github.com/Leonxlnx/cinetic) motion-design guide.
