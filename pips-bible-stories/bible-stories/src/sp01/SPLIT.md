# sp01 scene split (Task 4 / Task 5)

The split stays at 6/7 (natural: beat 6 ends the hillside/heavenly-host night; beat 7 starts the hurry to Bethlehem).

- **Task 4:** beats `0`, `T`, `1`, `2`, `3`, `4`, `5`, `6` (segments 0.1 .. 6.3, frames 0-5583).
- **Task 5:** beats `7`, `8`, `9`, `10`, `11`, `E` (segments 7.1 .. E, frames 5584-9939).

Files:
- `scenes/registry.ts`: each task edits only its own block (Task 5's entries start as PlaceholderScene).
- `sfxCues.ts`: each task adds cues only in its own block.
- `scenes/common.tsx`: shared helpers (Task 4 creates; signatures stable — Task 5 may add new helpers at the end, in
  its own marked section, but should not change existing ones). Task 5 scene files: own files (e.g. `B7Hurry.tsx`).
- Composition id `Sp01` is registered in `src/Sp01Compositions.tsx` + `src/Root.tsx`. Stills:
  `npm run stills:sp01` (= `node scripts/render_beat_stills.mjs sp01`).
- common.tsx helpers available now (NightSky, TownBack, TownStreet, ShelterBack/Front, Manger, Donkey, Cow, OilLamp, HillsBack, HillsideField, Campfire, Sheep, Lamb, Folk, IdlePip, stepBob, GloryLight, Angel, Host, MemoryCard, Stage, GardenBackdrop).
