# Why Does That Happen? — Windows setup checklist

This project makes the vertical (1080x1920) cartoon Shorts. It uses Remotion (React video), ElevenLabs voices and ffmpeg.

## 1. Install the tools (one time)
- [ ] **Node.js 20 LTS or newer**: https://nodejs.org (accept the defaults).
- [ ] **ffmpeg**: in PowerShell run `winget install Gyan.FFmpeg`, then close and reopen PowerShell. Check it with `ffmpeg -version`.
- [ ] **Python 3.10+** (only needed to make new voices and sound effects): `winget install Python.Python.3.12`. Check it with `python --version`.
- [ ] *(optional)* **VS Code**, to look at the code.

## 2. Unzip the project
- [ ] Unzip `why-does-that-happen-source.zip` somewhere short with no OneDrive syncing, e.g. `C:\Creator\why-does-that-happen`. Long paths and OneDrive folders can break `npm install`.
- [ ] Open PowerShell in that folder and run:
  ```
  npm install
  ```

## 3. Check it works
- [ ] `npx tsc --noEmit` should finish with no errors.
- [ ] `npm run studio` opens Remotion Studio in your browser. Pick `Ep01Onions` through `Ep05Cats` in the sidebar and press play.
- [ ] Test render (a few minutes):
  ```
  npx remotion render src/index.ts Ep05Cats out/ep05-cats.mp4 --codec=h264
  ```
  The first render downloads a headless Chrome. Allow it through the firewall if asked.

## 4. ElevenLabs key (only for new voices and sound effects)
Rendering the existing episodes doesn't need the key. Use it only when making Episode 6 onward.
- [ ] Set it once in PowerShell, pasting your own `sk_...` key in place of the placeholder:
  ```
  setx ELEVENLABS_API_KEY "sk_your_key_here"
  ```
- [ ] Close and reopen PowerShell. Never put the key in a project file or share it in a chat.
- [ ] The approved voices and their settings are in `voices/voices.json` and `voices/CAST-VOICES.md`: Jess = Jessica, Max = Charlie, Fern = Lily.

## 5. Where things are
| What | Where |
|---|---|
| Episode code (one folder per episode) | `src/episodes/ep01` … `ep05` |
| Characters (Jess, Max, Fern, Biscuit) | `src/characters/` |
| Sets (Kitchen, Bedroom, Park, Pool, LivingRoom) | `src/sets/` |
| Scripts, timings, render reports | `episodes/epNN-*/` (`SCRIPT.md`, `timeline.json`, `render-report.md`) |
| Shared animator rules | `episodes/ANIMATOR-BRIEF.md` |
| Voice and SFX audio | `public/ep01` … `public/ep05` |
| Audio pipeline per episode | `episodes/epNN-*/scripts/pipeline.py` (run with `python`) |
| Season 1 plan and post copy (all 10 episodes) | `season-1-post-copy.html` (open in a browser) and the online artifact |
| Finished videos | `out/` (not in the zip; copy the mp4s from the Mac's Creator folder) |

## 6. Making Episode 6 onward (with Claude Code on the PC)
Open Claude Code in the project folder and point it at:
1. `season-1-post-copy.html` for the episode's topic, setting and copy.
2. `episodes/ANIMATOR-BRIEF.md` and the most recent episode (`src/episodes/ep05`, `episodes/ep05-cats/`) as the pattern.
3. Its workflow: write the script → generate the voices and SFX (copy and adapt the latest `pipeline.py`) → animate → check the stills → render → measure loudness (aim for -14 to -17 LUFS, true peak ≤ -1 dBTP).

## Troubleshooting
- **`npm install` fails with path errors**: move the folder somewhere shorter, like `C:\Creator\...`.
- **Fonts look wrong on the first render**: they load from Google Fonts, so you need to be online.
- **`ffmpeg` not found**: reopen PowerShell after installing, or reboot.
- **`python` opens the Microsoft Store**: turn off the "python.exe" App Execution Alias in Windows Settings, or install Python from python.org.
