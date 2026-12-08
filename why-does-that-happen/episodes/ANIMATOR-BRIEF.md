# Animator brief (shared by every episode)

Project root: this folder's parent (`why-does-that-happen/`). Remotion 4.0.548, React 19, TS.

## Rules
- Do NOT run git commands, dispatch subagents, or call the ElevenLabs API / regenerate audio.
- Don't break existing compositions (CharacterSheet, CastVertical, Ep01Onions, and any earlier EpNN). Only additive changes to shared code (src/characters, src/components, src/props); keep defaults backward compatible.
- Stills go in docs/screenshots/epNN/ (never the project root).

## Read first
1. episodes/epNN-*/SCRIPT.md (approved script; follow every visual note) and timeline.json (single source of truth for timing; sfx entries carry a `volume`).
2. docs/cast-report.md (character APIs) and the Ep 1 code in src/episodes/ep01/ — reuse its patterns and components: caption system (speaker pill + word highlight, safe zones), EndCard, camera push-ins, MOUTH_OPTS per speaker (VO is already normalized to -16 LUFS, the same as Ep 1 after its level fix, so start from Ep 1's current MOUTH_OPTS), MASTER_VOLUME, per-effect volume handling.
3. episodes/ep01-onions/render-report.md — lessons learned (captions covering faces, props hidden, goggles reading as glasses, etc.).

## Build
- Composition `EpNN<Name>` 1080x1920, 30 fps, durationInFrames = timeline totalFrames, registered in src/Root.tsx. Code in src/episodes/epNN/.
- The episode's SETTING is new and must match the topic (see SCRIPT.md header). Build it as a reusable set in src/sets/<Name>.tsx and new props in src/props/. Fern is present in every episode, placed believably in the setting (desk, wagon, poolside table, bookshelf...).
- Only the speaking character's mouth moves (driven by their VO); non-speakers react.
- Burned-in captions as in Ep 1. Keep clear of bottom ~280 px and right ~140 px (platform UI) and keep key action out of the top ~200 px.
- The first 2 seconds must be a busy, readable hook.
- Mix: VO at full volume, each SFX at its timeline `volume` × MASTER_VOLUME. After rendering, measure the final mix: aim -14 to -17 LUFS integrated, true peak ≤ -1 dBTP; adjust MASTER_VOLUME for this episode if needed.

## Verify
1. `npx tsc --noEmit` passes.
2. A mid-beat still for every beat (docs/screenshots/epNN/beat-NN.png) — LOOK at each and fix: on-model characters, nothing clipped, captions readable and inside safe zones, nothing covering faces, correct speaker's mouth moving, setting reads clearly.
3. Render out/epNN-<slug>.mp4 (h264 + AAC). ffprobe duration ≈ timeline, 1080x1920, audio present; report final LUFS/true peak.
4. Spot-check 3 transitions (2 frames into a beat) for blank/glitch frames.

Write episodes/epNN-*/render-report.md (files, verification, deviations from the script's visual notes and why, concerns). Return only: status, one-line verification summary (incl. LUFS/true peak), concerns.
