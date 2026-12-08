# Task 1 review (Ep09 evidence art)

## Spec compliance: PASS

- Seven scenes exist with the briefed props: LetterTexture (bands 0..1, focus, labels), ArchiveShelves (one built-in tag, labels). Anchors exported.
- Palette: no hex literals or RED in kryptos-*.tsx; all colours come from the D0..D6 tone ramp (slate/fog). Screen drawn in slate inks.
- Letters: seeded via rng (9011, 9021), no real ciphertext fragments found (grepped K1/K4 openings). Cipher wheels show A-Z in order only.
- Line counts 223 / 235 / 195 (all <=240). index.ts: 2 export lines appended after the last existing line (append-only). package.json gains exactly the still:kit09 line (stills:ep08 is another agent's).
- Built-in tags: K1..K4 and SANBORN PAPERS at fontSize 42 in the 800x620 box, switchable off via labels.
- Root.tsx: only the KitSheetEp09 import and Still are this task's.
- tsc --noEmit (excluding src/longform): 0 errors (I ran it). Report's md5 check for Ep08 is claimed; not re-run.
- Kit sheet viewed: 12 prints plus 3 overlay checks; duotone halftone look consistent, one silhouette per scene, no faces/photos/logo.

## Findings

Critical: 0
Important: 0
Minor: 3

1. Minor - src/kit/scenes/kryptos-screen.tsx:137 / KitSheetEp09.tsx (K4 marker): K4 band sits at y~0.82-0.95, so a MarkerCircle around it touches the slot's bottom edge (visible in the overlay row). Fix: shift ROW0 up a little or give the episode a smaller ry; no change needed for the kit.
2. Minor - src/kit/scenes/kryptos-objects.tsx:20,23: cipher-wheel ring text is fontSize r*0.11-0.13, illegible at shot scale; fine as texture, just don't rely on it as readable.
3. Minor - LetterTexture bands 0.6 shows K1 and K2 labels only after each bracket completes (clamp01(bands*4-i)<1): intended, but episode timing should note labels pop at completion.
