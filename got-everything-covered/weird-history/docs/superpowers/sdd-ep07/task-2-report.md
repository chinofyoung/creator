# Task 2 report (Ep07 voice, SFX, timeline)

Status: DONE.
- Scripts copied from Ep06 and parameterized (ep07 paths, ep04 reuse for wind/gavel, new place_sfx, extra_gaps {7: 0.8}, overrun printout). Tests: RED (build_timeline absent, ModuleNotFoundError, run in a scratch dir), then GREEN (6 tests OK).
- VO 01-11 and creak/hoop/burst/rush/wall generated idempotently (tmp+rename, no empty files) into public/ep07; key never printed.
- totalFrames 1708 (56.93 s), in target; no lines cut.
- SFX word-synced; beat 7 none; wind at 0.25 volume under beat 8 only. Only overrun: beat 5 rush +44 into beat 6 (intended).
- Concern: wind entry has a `volume: 0.25` field the composition must honour. Audio analysed, not listened to.
- Full detail: episodes/ep07-london-beer-flood/audio-report.md
