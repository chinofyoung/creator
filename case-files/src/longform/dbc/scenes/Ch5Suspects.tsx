import React from "react";
import { useCurrentFrame } from "remotion";
import { IndexCard, Pin } from "../../../kit/paper";
import { Boeing727 } from "../../figures/aircraft";
import { CompositeSketch } from "../../figures/people";
import { EvidencePrint, RedString, Stamp, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { camAt, DeskStage, driftAt, lerpF, ramp, typedLines } from "../parts/stage";
import { CardDrawer, DesertRange, FingerprintCard, FlipCard, HeightChart, RedCross } from "../parts/places3";
import { OnDark } from "../parts/shots";

/**
 * Chapter 5, the suspects. Three typed index cards are dealt face down (5.1) and turned over one at a time:
 * McCoy (5.2-5.4), Weber (5.5-5.6), Christiansen (5.7-5.8). No portraits: names, years and the record only.
 * Each card carries a hedge tag for its whole line (INVESTIGATED BY THE FBI / SOME WRITERS HAVE ARGUED /
 * AS REPORTED / NAMED BY HIS BROTHER), and each ends with what ruled it out (RULED OUT, NOT A MATCH),
 * stamped after the keyword. 5.9 a heap of other names, every card UNPROVEN.
 */

type Card = { x: number; y: number; rot: number; title: string; lines: string[] };
const CW = 520;
const CH = 330;
export const CARDS: Record<"mccoy" | "weber" | "chris", Card> = {
  mccoy: { x: 130, y: 600, rot: -3, title: "McCOY, RICHARD", lines: ["1942–1974", "HIJACKING, APRIL 1972"] },
  weber: { x: 700, y: 630, rot: 1.5, title: "WEBER, DUANE", lines: ["1924–1995", "DEATHBED CLAIM"] },
  chris: { x: 1270, y: 600, rot: 3, title: "CHRISTIANSEN, KENNETH", lines: ["1926–1994", "NAMED 2007"] },
};
const centre = (c: Card): [number, number] => [c.x + CW / 2, c.y + CH / 2];
const pinOf = (c: Card): [number, number] => [c.x + CW / 2, c.y + 22];

/** The verdict stamp on a card (card-centred, desk px). */
const Verdict: React.FC<{ c: Card; text: string; land: number }> = ({ c, text, land }) => {
  const [x, y] = centre(c);
  return <Stamp text={text} x={x + 10} y={y + 95} rot={c.rot - 9} size={text.length > 9 ? 70 : 80} landFrame={land} dropScale={1.5} />;
};

/** The three cards on the desk. flips: 0..1 per card; verdicts: land frames (or null) per card. */
const SuspectCards: React.FC<{
  deal?: [number, number, number];
  flips?: [number, number, number];
  verdicts?: [number | null, number | null, number | null];
}> = ({ deal = [1, 1, 1], flips = [0, 0, 0], verdicts = [null, null, null] }) => {
  const keys = ["mccoy", "weber", "chris"] as const;
  const words = ["RULED OUT", "RULED OUT", "NOT A MATCH"];
  return (
    <>
      {keys.map((k, i) => {
        const c = CARDS[k];
        return <FlipCard key={k} x={c.x} y={c.y} w={CW} h={CH} rot={c.rot} deal={deal[i]} flip={flips[i]} title={c.title} lines={c.lines} size={36} titleSize={34} />;
      })}
      {keys.map((k, i) => (verdicts[i] !== null && flips[i] >= 1 ? <Verdict key={k} c={CARDS[k]} text={words[i]} land={verdicts[i] as number} /> : null))}
    </>
  );
};

const FBI_TAG = <TypedTag text="INVESTIGATED BY THE FBI" x={420} y={110} size={40} rot={-2} dot enterFrame={-20} />;
const PAST = -100;

/** 5.1 "Within five years, the FBI had looked at more than 800 suspects. Here are three names that keep coming up, and what the record says about each." */
export const B51Drawer: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const eight = wordAt("5.1", "eight");
  const three = wordAt("5.1", "three");
  const cam = camAt(
    [
      [0, { x: 960, y: 300, scale: 1.45 }],
      [eight, { x: 960, y: 330, scale: 1.35 }],
      [three - 4, { x: 960, y: 420, scale: 1.2 }],
      [three + 40, { x: 960, y: 600, scale: 1.02 }],
      [285, { x: 960, y: 600, scale: 1.06 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} overlay={<TypedTag text="800+ SUSPECTS" x={1500} y={150} size={50} rot={2} dot enterFrame={eight} typeFrames={10} />}>
      <CardDrawer x={580} y={40} riffle={lerpF(f, [6, three - 10], [0, 1])} />
      <SuspectCards deal={[ramp(f, three, 16), ramp(f, three + 10, 16), ramp(f, three + 20, 16)]} />
    </DeskStage>
  );
};

/** 5.2 "Richard McCoy. Five months after Cooper, McCoy hijacked a United jet out of Denver, demanded half a million dollars and four parachutes, and jumped over Utah." */
export const B52McCoy: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const hijacked = wordAt("5.2", "hijacked");
  const half = wordAt("5.2", "half");
  const [mx, my] = centre(CARDS.mccoy);
  const cam = camAt(
    [
      [0, { x: mx + 60, y: my - 40, scale: 1.75 }],
      [hijacked - 10, { x: mx + 120, y: my - 60, scale: 1.6 }],
      [hijacked + 24, { x: 900, y: 540, scale: 1.05 }],
      [332, { x: 920, y: 540, scale: 1.1 }],
    ],
    f,
  );
  return (
    <DeskStage
      cam={cam}
      overlay={
        <>
          {FBI_TAG}
          <TypedTag text="$500,000 · 4 PARACHUTES" x={1380} y={980} size={42} rot={1.5} dot enterFrame={half} typeFrames={14} />
        </>
      }
    >
      <SuspectCards flips={[ramp(f, 0, 14), 0, 0]} />
      <EvidencePrint x={820} y={110} w={900} h={560} rot={2} enterFrame={hijacked} dur={20} label="APRIL 1972 · OVER UTAH" labelSize={32}>
        <DesertRange drift={driftAt(f, 0.4)} />
        <Boeing727 view="side" bg="none" lights={false} rain={false} drift={driftAt(f, 0.4)} x={560} y={250} scale={0.8} />
      </EvidencePrint>
    </DeskStage>
  );
};

const REC = { x: 170, y: 250, w: 600, h: 310 };
/** 5.3 "He was arrested within days, escaped from prison in 1974, and was killed in a shootout with FBI agents that same year." */
export const B53Record: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const lines = ["RECORD · McCOY", "ARRESTED", "ESCAPED 1974", "KILLED 1974"];
  const typed = typedLines(f, lines, [-60, wordAt("5.3", "arrested"), wordAt("5.3", "escaped"), wordAt("5.3", "killed")], 0.6);
  const cam = camAt(
    [
      [0, { x: 880, y: 600, scale: 1.1 }],
      [140, { x: 900, y: 595, scale: 1.14 }],
      [264, { x: 880, y: 605, scale: 1.1 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} overlay={FBI_TAG}>
      <SuspectCards flips={[1, 0, 0]} />
      <EvidencePrint x={820} y={110} w={900} h={560} rot={2} enterFrame={-60} label="APRIL 1972 · OVER UTAH" labelSize={32}>
        <DesertRange drift={driftAt(f, 0.4, 1.3)} />
        <Boeing727 view="side" bg="none" lights={false} rain={false} drift={driftAt(f, 0.4, 1.3)} x={560} y={250} scale={0.8} />
      </EvidencePrint>
      <IndexCard {...REC} rot={-1.5} title={lines[0]} lines={lines.slice(1)} size={40} titleSize={32} typeProgress={typed} enter={ramp(f, -12, 12)} from="left" pin={{ x: REC.w / 2, y: 18 }} />
      {/* the record card is tied to McCoy's card */}
      <OnDark>
        <RedString from={[REC.x + REC.w / 2, REC.y + REC.h - 20]} to={pinOf(CARDS.mccoy)} drawStart={-20} drawEnd={-1} sag={18} />
      </OnDark>
      <Pin x={pinOf(CARDS.mccoy)[0]} y={pinOf(CARDS.mccoy)[1]} />
    </DeskStage>
  );
};

const SK = { cx: 1460, cy: 330, scale: 0.85 };
/** 5.4 "Some writers have argued he was Cooper. But the FBI ruled him out. McCoy was 29, far younger than the man the crew described, and didn't match their description." */
export const B54RuledOut: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const argued = wordAt("5.4", "argued");
  const cooper = wordEnd("5.4", "Cooper.");
  const ruled = wordAt("5.4", "ruled");
  const land = wordEnd("5.4", "out.") + 2;
  const mccoy = wordAt("5.4", "McCoy");
  const skPin: [number, number] = [SK.cx, SK.cy - (520 * SK.scale) / 2 + 18];
  const slack = ramp(f, ruled, land - ruled);
  const end: [number, number] = [skPin[0] - 160 * slack, skPin[1] + 470 * slack];
  const from = pinOf(CARDS.mccoy);
  const cam = camAt(
    [
      [0, { x: 900, y: 560, scale: 1.05 }],
      [land, { x: 860, y: 560, scale: 1.08 }],
      [land + 30, { x: 620, y: 700, scale: 1.4 }],
      [326, { x: 600, y: 700, scale: 1.48 }],
    ],
    f,
  );
  return (
    <DeskStage
      cam={cam}
      overlay={
        <>
          <TypedTag text="SOME WRITERS HAVE ARGUED" x={460} y={110} size={40} rot={-2} dot enterFrame={-20} />
          <TypedTag text="AGE 29 · CREW: MID-40s" x={1340} y={980} size={42} rot={1.5} dot enterFrame={mccoy} typeFrames={14} />
        </>
      }
    >
      <SuspectCards flips={[1, 0, 0]} verdicts={[land, null, null]} />
      <CompositeSketch x={SK.cx} y={SK.cy} scale={SK.scale} rot={3} label="COMPOSITE · ILLUSTRATION" />
      <OnDark>
        <RedString from={from} to={end} drawStart={argued} drawEnd={cooper} sag={40 + 140 * slack} />
      </OnDark>
      <Pin x={from[0]} y={from[1]} />
      {slack < 1 ? <Pin x={skPin[0]} y={skPin[1]} progress={1 - slack} /> : <Pin x={skPin[0]} y={skPin[1]} />}
    </DeskStage>
  );
};

/** 5.5 "Duane Weber. In 1995, as he was dying, Weber is said to have told his wife, “I'm Dan Cooper.”" */
export const B55Weber: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const im = wordAt("5.5", "\"I'm");
  const [wx, wy] = centre(CARDS.weber);
  const cam = camAt(
    [
      [0, { x: wx - 60, y: wy - 60, scale: 1.75 }],
      [130, { x: wx, y: wy - 80, scale: 1.6 }],
      [257, { x: wx + 20, y: wy - 120, scale: 1.45 }],
    ],
    f,
  );
  return (
    <DeskStage
      cam={cam}
      overlay={
        <>
          {FBI_TAG}
          <TypedTag text="“I'M DAN COOPER” · AS REPORTED" x={1220} y={170} size={42} rot={1.5} dot enterFrame={im} typeFrames={6} />
        </>
      }
    >
      <SuspectCards flips={[1, ramp(f, 0, 14), 0]} verdicts={[PAST, null, null]} />
    </DeskStage>
  );
};

/** 5.6 "The FBI checked. His fingerprints didn't match the prints found on the plane, and he was ruled out." */
export const B56Prints: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const match = wordEnd("5.6", "match") + 2;
  const land = wordEnd("5.6", "out.") + 2;
  const cam = camAt(
    [
      [0, { x: 980, y: 380, scale: 1.4 }],
      [match + 14, { x: 980, y: 410, scale: 1.3 }],
      [land - 20, { x: 960, y: 540, scale: 1.0 }],
      [182, { x: 960, y: 545, scale: 1.03 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} overlay={FBI_TAG}>
      <SuspectCards flips={[1, 1, 0]} verdicts={[PAST, land, null]} />
      <FingerprintCard x={380} y={200} rot={-2} title="PRINTS · FOUND ON THE PLANE" seed={1} />
      <FingerprintCard x={1020} y={210} rot={2} title="PRINTS · WEBER" seed={2} />
      <OnDark>
        <RedCross x={1280} y={380} size={240} p={ramp(f, match, 14)} width={12} />
      </OnDark>
    </DeskStage>
  );
};

/** 5.7 "Kenneth Christiansen, a former paratrooper who had worked for Northwest Orient. In 2007, years after his death, his brother publicly suggested he was Cooper." */
export const B57Christiansen: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const para = wordAt("5.7", "paratrooper");
  const brother = wordAt("5.7", "brother");
  const [cx, cy] = centre(CARDS.chris);
  const cam = camAt(
    [
      [0, { x: cx - 80, y: cy - 60, scale: 1.75 }],
      [para + 30, { x: cx - 160, y: cy - 120, scale: 1.55 }],
      [336, { x: cx - 220, y: cy - 160, scale: 1.4 }],
    ],
    f,
  );
  return (
    <DeskStage
      cam={cam}
      overlay={
        <>
          {FBI_TAG}
          <TypedTag text="FORMER PARATROOPER · NW EMPLOYEE" x={1260} y={200} size={40} rot={1.5} dot enterFrame={para} typeFrames={18} />
          <TypedTag text="NAMED 2007 · BY HIS BROTHER" x={1300} y={960} size={42} rot={-1.5} dot enterFrame={brother} typeFrames={14} />
        </>
      }
    >
      <SuspectCards flips={[1, 1, ramp(f, 0, 14)]} verdicts={[PAST, PAST, null]} />
    </DeskStage>
  );
};

/** 5.8 "The FBI said he wasn't a viable suspect. He was shorter and lighter than the man the crew described, and nothing put him on the plane." */
export const B58Height: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const shorter = wordAt("5.8", "shorter");
  const lighter = wordAt("5.8", "lighter");
  const nothing = wordAt("5.8", "nothing");
  const land = wordEnd("5.8", "plane.") + 2;
  const desc = ["DESCRIPTION · CREW", "ABOUT 6 FT", "MID-40s"];
  const cam = camAt(
    [
      [0, { x: 880, y: 520, scale: 1.15 }],
      [lighter + 30, { x: 960, y: 520, scale: 1.18 }],
      [nothing + 10, { x: 960, y: 560, scale: 1.0 }],
      [256, { x: 970, y: 562, scale: 1.03 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} overlay={FBI_TAG}>
      <SuspectCards flips={[1, 1, 1]} verdicts={[PAST, PAST, land]} />
      <IndexCard x={170} y={190} w={520} h={300} rot={-2} title={desc[0]} lines={desc.slice(1)} size={42} titleSize={32} typeProgress={1} enter={1} pin={{ x: 260, y: 18 }} />
      <HeightChart x={730} y={180} rot={1.5} bars={ramp(f, shorter - 4, 18)} gap={ramp(f, lighter, 26)} />
    </DeskStage>
  );
};

const HEAP = Array.from({ length: 9 }).map((_, i) => ({
  x: 180 + ((i * 431) % 1100),
  y: 140 + ((i * 263) % 520),
  rot: ((i * 37) % 24) - 12,
}));
/** 5.9 "Many others have been named since. None has ever been proven." */
export const B59Heap: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const land = wordEnd("5.9", "proven.") + 2;
  const cam = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.12 }],
      [137, { x: 960, y: 560, scale: 1.0 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} overlay={<TypedTag text="NAMES WITHHELD · ILLUSTRATIVE" x={1540} y={985} size={30} rot={1.5} enterFrame={-20} />}>
      {HEAP.map((c, i) => {
        const enter = ramp(f, -30 + i * 7, 14);
        return (
          <IndexCard key={i} x={c.x} y={c.y} w={520} h={300} rot={c.rot} title={`SUSPECT · NAMED ${1972 + ((i * 7) % 40)}`} lines={["NAME: [WITHHELD]", "STATUS:"]} size={34} titleSize={30} enter={enter} from={i % 2 ? "right" : "left"}>
            {enter >= 1 ? <Stamp text="UNPROVEN" x={300} y={200} rot={-10 + (i % 3) * 6} size={64} landFrame={PAST} /> : null}
          </IndexCard>
        );
      })}
      <Stamp text="UNPROVEN" x={960} y={560} rot={-8} size={190} landFrame={land} />
    </DeskStage>
  );
};
