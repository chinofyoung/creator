# Channel art: "Why Does That Happen?"

All files are sRGB PNGs with no transparency. They are rendered from `src/branding/`, which has its own Remotion entry point. They use the approved cast rigs (Jess, Max and Fern) and the channel palette in `src/theme.ts`.

## Files to upload

| File | Size | Where it goes |
|---|---|---|
| `profile-youtube-800.png` | 800 x 800 | YouTube Studio → Customization → Branding → **Picture** |
| `profile-facebook-720.png` | 720 x 720 | Facebook Page → click the profile picture → **Update profile picture** |
| `banner-youtube-2560x1440.png` | 2560 x 1440 | YouTube Studio → Customization → Branding → **Banner image** |
| `cover-facebook-1640x924.png` | 1640 x 924 | Facebook Page → **Edit cover photo** → Upload photo |

After you upload, accept the default crop. Both platforms centre the image.

## Review-only files (do not upload)

| File | What it shows |
|---|---|
| `check-youtube-safe.png` | The banner with its crop areas outlined: TV (full 2560 x 1440), desktop (the 2560 x 423 band), tablet (1855 x 423), and the all-devices/mobile safe area (1546 x 423, in red). Everything outside the desktop band is darkened. |
| `check-facebook-safe.png` | The cover with its crop areas outlined: the desktop band (about 1640 x 624), the mobile crop (about 1230 x 692) and the safe region (1230 x 460, in red). It also marks the profile-picture overlap on desktop (approximate) and the lower-left quarter that should stay free of key content. |
| `check-profile-64.png` | The profile picture at 64 x 64 inside a circle mask, to check that it reads at small sizes. |

## Safe-area notes

- **Profile picture.** Both platforms crop it to a circle. The design is Fern's face, filling the centre of a sky-blue sunburst with a sunshine disc behind her. There is no text. The glasses, eyes and smile sit well inside the circle, and only the tips of fronds touch the edge. At 64 px it still reads as a pot with a face and glasses.
- **YouTube banner.** The title lockup, the tagline and all three faces are inside the centred 1546 x 423 safe area (x 507–2053, y 509–931). Jess points up at a "?" bubble, Fern dozes on the counter in her glasses, and Max stands smug with his arms folded. The rest of the image is extra background: sky, clouds, the sun, science doodles (atoms, bulbs, question marks, popcorn, a water drop and a magnet), and counter-top props (apples, an onion, popcorn). The counter is shown in full only on TVs, and the image still works when it is cropped away.
- **Facebook cover.** The title, the tagline and all three faces are inside the centred 1230 x 460 region (x 205–1435, y 232–692). The title sits upper-left and the cast is on the right. The lower-left quarter, where the profile picture overlaps on desktop, holds only background: the counter, an apple and an onion.
- Facebook's crop sizes change from time to time. If the platform shifts them, the safe region still leaves margin on every side.

## Re-rendering

```bash
npx remotion still src/branding/index.ts <CompositionId> branding/<file>.png --frame=20 --image-format=png
```

The composition IDs are `ProfileYouTube`, `ProfileFacebook`, `ProfileCheck64`, `BannerYouTube`, `CheckYouTube`, `CoverFacebook` and `CheckFacebook`. There is also `ProfileCircle`, a full-size circle preview. Frame 20 is used because no character is blinking or yawning in it.
