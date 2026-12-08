import React from "react";
import { HalftoneDefs } from "../kit/Halftone";
import { titleFont } from "../kit/fonts";
import { ink } from "../kit/palette";
import { PaperWide } from "./kit/PaperWide";
import { LH, LW } from "./kit/frame";
import { Txt } from "./figures/lfShared";
import { BenDay, Herschel, Locke, Newsboy, Poe, Professor, Reader1835 } from "./figures/MoonHoaxPeople";
import { BipedBeaver, ManBat, MoonBison, MoonUnicorn } from "./figures/MoonCreatures";
import { BeaverVillage, CapeObservatory, Moon, MoonLandscape, SapphireTemple, Telescope1835 } from "./figures/MoonPlaces";
import { Balloon, CalendarPage, CelestialBook, CirculationChart, GrantPortrait, HandPress, HeadlineStrip, HeraldMasthead, JournalCover, LetterPile, Lithograph, MessengerMag, Pamphlet, PriceCard, SpecimenLabel, SunPage } from "./figures/NewsProps";
import { NYStreet1835, SunOffice, Tavern } from "./figures/NYC1835";

/** LF02 (Moon Hoax) design-review sheets, 1920×1080: a = people of 1835, b = the Moon, c = New York, the paper and props. */

const Sheet: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <PaperWide>
    <svg width={LW} height={LH} viewBox={`0 0 ${LW} ${LH}`} style={{ position: "absolute", left: 0, top: 0 }}>
      <HalftoneDefs />
      <text x={70} y={96} fontFamily={titleFont} fontSize={48} fill={ink.brick}>
        CAST SHEET
      </text>
      <Txt x={1850} y={92} size={24} anchor="end" spacing={2}>
        {`WEIRD HISTORY · LF02 MOON HOAX · ${title}`}
      </Txt>
      {children}
    </svg>
  </PaperWide>
);

const Label: React.FC<{ x: number; y: number; children: React.ReactNode; color?: string; size?: number }> = ({ x, y, children, color, size = 19 }) => (
  <Txt x={x} y={y} size={size} spacing={1.5} fill={color}>
    {children}
  </Txt>
);
const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.4} />;

export const CastSheetLF02a: React.FC = () => (
  <Sheet title="A · PEOPLE OF 1835">
    <Ground x0={70} x1={1850} y={520} />
    <Locke x={140} y={520} scale={0.9} pose="stand" />
    <Locke x={290} y={520} scale={0.9} pose="write" flicker={0.3} />
    <Locke x={520} y={520} scale={0.9} pose="drink" />
    <Locke x={660} y={520} scale={0.9} pose="gesture" hat />
    <Label x={400} y={552}>LOCKE · STAND / WRITE / DRINK / GESTURE</Label>
    <Herschel x={830} y={520} scale={0.9} pose="observe" />
    <Herschel x={980} y={520} scale={0.9} pose="read" />
    <Herschel x={1130} y={520} scale={0.9} pose="smile" />
    <Herschel x={1280} y={520} scale={0.9} pose="sigh" />
    <Label x={1055} y={552}>HERSCHEL · OBSERVE / READ / SMILE / SIGH</Label>
    <BenDay x={1450} y={520} scale={0.9} pose="stand" />
    <BenDay x={1590} y={520} scale={0.9} pose="press" />
    <Label x={1530} y={552}>BENJAMIN DAY · STAND / PRESS</Label>
    <Poe x={1760} y={520} scale={0.9} pose="glower" />
    <Label x={1760} y={552}>POE · GLOWER</Label>
    <Ground x0={70} x1={1850} y={985} />
    <Poe x={130} y={985} scale={0.9} pose="write" moustache />
    <Label x={130} y={1018}>POE · WRITE (1844)</Label>
    <Newsboy x={290} y={985} scale={0.9} pose="shout" />
    <Newsboy x={420} y={985} scale={0.9} pose="run" phase={0.2} />
    <Label x={355} y={1018}>NEWSBOY · SHOUT / RUN</Label>
    <Reader1835 x={570} y={985} scale={0.9} variant="gent" pose="read" />
    <Reader1835 x={720} y={985} scale={0.9} variant="woman" pose="read" />
    <Reader1835 x={870} y={985} scale={0.9} variant="man" pose="read" />
    <Reader1835 x={1020} y={985} scale={0.9} variant="gent" pose="point" tint="brick" />
    <Reader1835 x={1170} y={985} scale={0.9} variant="woman" pose="gasp" tint="brick" />
    <Reader1835 x={1310} y={985} scale={0.9} variant="man" pose="point" />
    <Label x={940} y={1018}>READER 1835 · GENT / WOMAN / MAN · READ / POINT / GASP</Label>
    <Professor x={1480} y={985} scale={0.9} pose="knock" />
    <Professor x={1640} y={985} scale={0.9} pose="shrug" variant={1} />
    <Professor x={1780} y={985} scale={0.9} variant={1} facing="left" />
    <Label x={1630} y={1018}>PROFESSOR · KNOCK / SHRUG / STAND</Label>
  </Sheet>
);

const Thumb: React.FC<{ x: number; y: number; w: number; children: React.ReactNode }> = ({ x, y, w, children }) => (
  <svg x={x} y={y} width={w} height={(w * 1080) / 1920} viewBox="0 0 1920 1080">
    {children}
    <rect width={1920} height={1080} fill="none" stroke={ink.outline} strokeWidth={12} />
  </svg>
);

export const CastSheetLF02b: React.FC = () => (
  <Sheet title="B · THE MOON">
    {/* man-bats against the night, one against the Moon */}
    <rect x={60} y={124} width={1180} height={420} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
    <rect x={60} y={124} width={1180} height={420} fill="url(#ht-navy)" opacity={0.5} />
    <ManBat x={120} y={500} scale={0.95} pose="stand" />
    <ManBat x={450} y={500} scale={0.95} pose="wings" phase={0.25} />
    <ManBat x={780} y={500} scale={0.95} pose="talk" phase={0.1} />
    <ManBat x={920} y={500} scale={0.95} pose="eat" facing="left" phase={0.3} />
    <ManBat x={1000} y={500} scale={0.25} pose="wings" />
    <ManBat x={1060} y={500} scale={0.25} pose="stand" />
    <ManBat x={1100} y={500} scale={0.25} pose="talk" facing="left" />
    <Moon x={1140} y={270} r={88} />
    <ManBat x={1140} y={330} scale={0.38} pose="wings" silhouette />
    <Label x={650} y={534} color={ink.paper}>MAN-BAT · STAND / WINGS / TALK / EAT · 25% · SILHOUETTE</Label>
    <Thumb x={1260} y={124} w={600}>
      <MoonLandscape width={1920} height={1080} waveT={0.3} />
    </Thumb>
    <Label x={1560} y={490}>MOON LANDSCAPE (ALL LAYERS)</Label>
    <Thumb x={1260} y={500} w={280}>
      <MoonLandscape width={1920} height={1080} layers={["cliffs", "lake"]} waveT={0.6} earth={false} />
    </Thumb>
    <BeaverVillage x={1710} y={640} scale={0.32} smokeT={0.4} />
    <BipedBeaver x={1820} y={640} scale={0.3} phase={0.4} facing="left" />
    <Label x={1710} y={670}>BEAVER VILLAGE</Label>
    <Ground x0={70} x1={1120} y={960} />
    <MoonBison x={200} y={960} scale={0.75} />
    <MoonUnicorn x={470} y={960} scale={0.75} />
    <MoonUnicorn x={680} y={960} scale={0.75} headTurn={1} />
    <BipedBeaver x={860} y={960} scale={0.85} phase={0.2} />
    <BipedBeaver x={1010} y={960} scale={0.85} pose="carry" facing="left" />
    <Label x={600} y={1000}>MOON BISON · UNICORN / TURN · BIPED BEAVER WALK / CARRY</Label>
    <SapphireTemple x={1270} y={960} scale={0.36} t={0.2} />
    <Label x={1270} y={1000}>SAPPHIRE TEMPLE</Label>
    <Telescope1835 x={1580} y={960} scale={0.3} />
    <Telescope1835 x={1790} y={960} scale={0.22} burning={0.8} men={false} />
    <Label x={1650} y={1000}>TELESCOPE 1835 · BURNING 0.8</Label>
  </Sheet>
);

export const CastSheetLF02c: React.FC = () => (
  <Sheet title="C · NEW YORK, THE CAPE & THE PAPER">
    <Thumb x={60} y={124} w={500}>
      <NYStreet1835 width={1920} height={1080} t={0.2} />
    </Thumb>
    <Label x={310} y={430}>NEW YORK STREET 1835 · DAY</Label>
    <Thumb x={580} y={124} w={500}>
      <NYStreet1835 width={1920} height={1080} night moon={0.8} t={0.2} />
    </Thumb>
    <Label x={830} y={430}>NIGHT · MOON RISING</Label>
    <Thumb x={1100} y={124} w={500}>
      <CapeObservatory width={1920} height={1080} t={0.2} />
    </Thumb>
    <Label x={1350} y={430}>CAPE OF GOOD HOPE</Label>
    <SunPage x={1740} y={262} scale={0.3} day={0} />
    <Label x={1740} y={422}>DAY 0 (FOLDED)</Label>
    <SunPage x={260} y={730} scale={0.6} day={1} />
    <SunPage x={620} y={760} scale={0.4} day={4} highlight={1} rot={4} />
    <Label x={420} y={1030}>SUN PAGE · DAY 1 / DAY 4 + HIGHLIGHT</Label>
    <CalendarPage x={770} y={520} scale={0.2} month="NOVEMBER" />
    <SunOffice x={950} y={690} scale={0.32} />
    <Label x={950} y={720} size={15}>SUN OFFICE</Label>
    <Tavern x={950} y={1000} scale={0.26} t={0.2} />
    <Label x={950} y={1030} size={15}>TAVERN</Label>
    <HandPress x={1210} y={700} scale={0.36} pullT={0.5} />
    <Label x={1200} y={720} size={15}>HAND PRESS</Label>
    <Pamphlet x={1380} y={610} scale={0.3} stack={4} />
    <HeraldMasthead x={1640} y={540} scale={0.42} />
    <CirculationChart x={1640} y={720} scale={0.36} value={0.85} />
    <PriceCard x={1810} y={700} scale={0.28} flip={0.9} />
    <SpecimenLabel x={1290} y={800} scale={0.4} />
    <HeadlineStrip x={1600} y={860} scale={0.3} text="A SHOCKING MURDER" rot={-3} />
    <JournalCover x={1170} y={950} scale={0.2} />
    <GrantPortrait x={1270} y={955} scale={0.2} />
    <CelestialBook x={1390} y={955} scale={0.2} figure="4,200,000,000" />
    <MessengerMag x={1560} y={955} scale={0.2} />
    <Balloon x={1675} y={950} scale={0.2} />
    <Lithograph x={1795} y={880} scale={0.26} />
    <LetterPile x={1790} y={1010} scale={0.25} count={10} />
    <Label x={1480} y={1030} size={15}>JOURNAL · GRANT · BOOK · MESSENGER · BALLOON · PRINT · LETTERS</Label>
  </Sheet>
);
