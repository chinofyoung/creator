import React from "react";
import { ink } from "../palette";
import { bodyFont } from "../fonts";
import { ell, fmt, Limb, offFor, ParentScale, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { Arm, ArmSpec, Hand, Motion, useLn } from "./human";
import { HeadShape, HoseLeg, ik, Neck, Sweat } from "./medieval";
import { Bucket } from "./Bucket";
import {
  CARRY_BUCKET,
  CARRY_BUCKET_SCALE,
  HEAD,
  HERALD_SCROLL,
  HIP_Y,
  SH,
  SHIN,
  SOLDIER_SEAT_Y,
  SoldierPose,
  soldierKey,
  SpearSpec,
  THIGH,
} from "./italianSoldierPoses";

export { CARRY_BUCKET, CARRY_BUCKET_SCALE, HERALD_SCROLL, SOLDIER_SEAT_Y };
export type { SoldierPose };

export type SoldierCity = "modena" | "bologna";
export type SoldierExpression = "neutral" | "sneaky" | "proud" | "nervous" | "glum";

export type ItalianSoldierProps = {
  /** Foot centre (ground point between the shoes), in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = hero size, about 310 px to the helmet top (spear tip about 400 px). Built to read down to 0.25. */
  scale?: number;
  /** Which way he faces / walks. Default "right". */
  facing?: "left" | "right";
  /** Modena: mustard | navy mi-parti tabard and hose. Bologna: paper tabard with a brick cross, brick sleeves and hose. */
  city: SoldierCity;
  pose?: SoldierPose;
  /** 0..1 loop phase for march / tiptoe / carryBucket / charge / cheer. march (f/24)%1, tiptoe (f/30)%1, charge (f/14)%1, cheer (f/20)%1. */
  phase?: number;
  expression?: SoldierExpression;
  /** Fly a city banner from the spear (only when the spear is in hand, not slung). */
  banner?: boolean;
  /** 0 = bushy moustache, 1 = clean-shaven, 2 = stubble beard. Vary it across a crowd. Default 0. */
  variant?: 0 | 1 | 2;
  /** "sit": draw the stone block he sits on. Turn off to sit him on a well rim (WELL_RIM_Y) instead. Default true. */
  seat?: boolean;
  /** "herald": lines of text on the unrolled scroll (Oswald, upright even when facing left). */
  scrollText?: string[];
};

type Look = { tabardB: string; tabardF: string; sleeveB: string; sleeveF: string; hoseB: string; hoseF: string; cross: boolean };
const LOOK: Record<SoldierCity, Look> = {
  // Modena's yellow and blue, worn mi-parti (counterchanged sleeves and hose)
  modena: { tabardB: ink.mustard, tabardF: ink.navy, sleeveB: ink.navy, sleeveF: ink.mustard, hoseB: ink.mustard, hoseF: ink.navy, cross: false },
  // Bologna's red cross on white
  bologna: { tabardB: ink.paper, tabardF: ink.paper, sleeveB: ink.brick, sleeveF: ink.brick, hoseB: ink.brick, hoseF: ink.brick, cross: true },
};

const htFor = (c: string) => (c === ink.navy ? "ht-navy" : c === ink.brick ? "ht-brick" : c === ink.mustard ? "ht-mustard" : undefined);

/** Face for a head of about 30 × 34 (head-local units). */
const SoldierFace: React.FC<{ ex: SoldierExpression; w: number; off: number; lod: boolean; shout: boolean; variant: 0 | 1 | 2 }> = ({ ex, w, off, lod, shout, variant }) => {
  const ln = useLn(w);
  const k = ink.outline;
  const L = -12;
  const R = 13;
  return (
    <g>
      {!lod && (
        <>
          <circle cx={-20} cy={14} r={7} fill="url(#ht-brick)" />
          <circle cx={21} cy={14} r={7} fill="url(#ht-brick)" />
        </>
      )}
      {variant === 2 && <path d="M-27,10 Q-26,40 0,42 Q26,40 27,10 Q20,30 0,32 Q-20,30 -27,10Z" fill="url(#ht-navy)" opacity={0.9} />}
      {ex === "neutral" && (
        <>
          <circle cx={L} cy={0} r={4.4} fill={k} />
          <circle cx={R} cy={0} r={4.4} fill={k} />
          {ln(`M${L - 7},-11 Q${L},-14 ${L + 7},-11 M${R - 7},-11 Q${R},-14 ${R + 7},-11`, 0.75)}
        </>
      )}
      {ex === "sneaky" && (
        <>
          {/* narrowed eyes glancing forward, lids flat on top, brows down at the middle */}
          <path d={`M${L - 8},-1 L${L + 7},-1 Q${L},8 ${L - 8},-1Z M${R - 7},-1 L${R + 8},-1 Q${R},8 ${R - 7},-1Z`} fill={ink.paper} stroke={k} strokeWidth={w * 0.5} />
          <circle cx={L + 4} cy={1.5} r={3} fill={k} />
          <circle cx={R + 5} cy={1.5} r={3} fill={k} />
          {ln(`M${L - 8},-12 L${L + 7},-6 M${R - 7},-6 L${R + 8},-12`, 0.95)}
        </>
      )}
      {ex === "proud" && (
        <>
          {ln(`M${L - 7},1 Q${L},-7 ${L + 7},1 M${R - 7},1 Q${R},-7 ${R + 7},1`, 0.95)}
          {ln(`M${L - 7},-15 Q${L},-20 ${L + 7},-15 M${R - 7},-15 Q${R},-20 ${R + 7},-15`, 0.75)}
        </>
      )}
      {ex === "nervous" && (
        <>
          <circle cx={L} cy={0} r={7.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
          <circle cx={R} cy={0} r={7.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
          <circle cx={L + 1} cy={0} r={2.4} fill={k} />
          <circle cx={R + 1} cy={0} r={2.4} fill={k} />
          {ln(`M${L - 8},-11 L${L + 6},-16 M${R - 6},-16 L${R + 8},-11`, 0.85)}
        </>
      )}
      {ex === "glum" && (
        <>
          {ln(`M${L - 7},-1 Q${L},2 ${L + 7},-1 M${R - 7},-1 Q${R},2 ${R + 7},-1`, 0.85)}
          <circle cx={L} cy={3.5} r={3.2} fill={k} />
          <circle cx={R} cy={3.5} r={3.2} fill={k} />
          {ln(`M${L - 8},-8 L${L + 7},-13 M${R - 7},-13 L${R + 8},-8`, 0.85)}
        </>
      )}
      {/* mouth (under the moustache) */}
      {shout ? (
        <g>
          <path d="M-10,22 Q0,16 10,22 Q12,38 0,40 Q-12,38 -10,22Z" fill={k} />
          <path d="M-6,34 Q0,30 6,34 Q4,39 0,39 Q-4,39 -6,34Z" fill={ink.brick} />
        </g>
      ) : ex === "proud" ? (
        <path d="M-12,22 Q0,20 12,22 Q10,34 0,35 Q-10,34 -12,22Z" fill={k} />
      ) : ex === "sneaky" ? (
        ln("M-8,26 Q4,30 12,21", 0.8)
      ) : ex === "nervous" ? (
        ln("M-10,27 Q-5,23 0,27 Q5,31 10,26", 0.75)
      ) : ex === "glum" ? (
        ln("M-8,30 Q0,23 8,30", 0.8)
      ) : (
        ln("M-6,26 Q0,29 6,26", 0.7)
      )}
      {/* a big comic nose */}
      <Plate d={ell(6, 9, 9.5, 8.5)} fill={ink.skin} w={w * 0.75} off={off * 0.3} />
      {variant === 0 && <path d="M-20,20 Q-12,9 0,15 Q12,9 22,20 Q14,18 10,22 Q4,18 0,20 Q-4,18 -10,22 Q-14,18 -20,20Z" fill={k} />}
      {ex === "nervous" && !lod && <Sweat x={36} y={-14} r={5} w={w} />}
    </g>
  );
};

/** Kettle hat (chapel de fer): a steel dome with a wide brim, head-local units. */
const KettleHat: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
  <g transform="translate(0,-9)">
    <Plate d="M-31,-12 Q-35,-58 0,-61 Q35,-58 31,-12Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
    {!lod && <path d="M-16,-50 Q-22,-34 -20,-18" stroke={ink.paper} strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" />}
    <path d="M0,-61 L0,-13" stroke={ink.outline} strokeWidth={w * 0.45} opacity={0.7} />
    <Plate d="M-56,-2 Q-52,-16 -30,-15 L30,-15 Q52,-16 56,-2 Q30,-10 0,-9 Q-30,-10 -56,-2Z" fill={ink.khaki} w={w} off={off * 0.6} ht="ht-khaki" htOpacity={0.4} />
    {!lod && [-24, -8, 8, 24].map((rx) => <circle key={rx} cx={rx} cy={-17} r={2.2} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.25} />)}
  </g>
);

/** The city banner flying from near the spear tip (spear frame: shaft along −y, flag streaming toward −x). */
const Banner: React.FC<{ city: SoldierCity; top: number; w: number; off: number; phase: number; id: string }> = ({ city, top, w, off, phase, id }) => {
  const wv = Math.sin(phase * Math.PI * 2) * 8;
  const y0 = top + 46;
  const y1 = y0 + 104;
  const flag = `M0,${y0} Q-60,${y0 - 10 + wv} -130,${y0 + wv * 0.5} L-112,${(y0 + y1) / 2} L-130,${y1 + wv * 0.5} Q-60,${y1 + 4 - wv} 0,${y1}Z`;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-fl`}>
          <path d={flag} />
        </clipPath>
      </defs>
      <Plate d={flag} fill={city === "modena" ? ink.mustard : ink.paper} w={w} off={off} />
      <g clipPath={`url(#${id}-fl)`} transform={`translate(${off},${off * 0.7})`}>
        {city === "modena" ? (
          <rect x={-140} y={(y0 + y1) / 2 - 2} width={150} height={80} fill={ink.navy} />
        ) : (
          <>
            <rect x={-140} y={(y0 + y1) / 2 - 11 + wv * 0.25} width={150} height={22} fill={ink.brick} />
            <rect x={-66} y={y0 - 20} width={22} height={150} fill={ink.brick} />
          </>
        )}
      </g>
      <path d={flag} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
    </g>
  );
};

/** A spear: khaki ash shaft with a steel leaf-blade head, drawn about its grip. */
const Spear: React.FC<{ s: SpearSpec; w: number; off: number; banner?: React.ReactNode }> = ({ s, w, off, banner }) => (
  <g transform={`translate(${fmt(s.grip[0])},${fmt(s.grip[1])}) rotate(${fmt(s.deg)})`}>
    <Limb d={`M0,${s.down} L0,${-s.up}`} width={8} color={ink.khaki} w={w * 0.75} off={off * 0.4} />
    {banner}
    <Plate d={`M0,${-s.up - 44} Q10,${-s.up - 18} 7,${-s.up} L-7,${-s.up} Q-10,${-s.up - 18} 0,${-s.up - 44}Z`} fill={ink.paper} w={w * 0.8} off={off * 0.4} ht="ht-navy" htOpacity={0.35} />
    <Plate d={`M-9,${-s.up + 2} L9,${-s.up + 2} L7,${-s.up + 12} L-7,${-s.up + 12}Z`} fill={ink.navy} w={w * 0.6} off={0} />
  </g>
);

/** A comic medieval foot soldier of Modena or Bologna, 1325: kettle hat, city tabard, spear. Never grotesque. */
export const ItalianSoldier: React.FC<ItalianSoldierProps> = ({
  x,
  y,
  scale = 1,
  facing = "right",
  city,
  pose = "stand",
  phase = 0,
  expression = "neutral",
  banner = false,
  variant = 0,
  seat = true,
  scrollText,
}) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("isold");
  const dir = facing === "left" ? -1 : 1;
  const k = soldierKey(pose, phase);
  const look = LOOK[city];
  const sit = pose === "sit";

  const hipB: Pt = [-12 + k.bx, HIP_Y + k.by];
  const hipF: Pt = [12 + k.bx, HIP_Y + k.by];
  const kneeB = k.kneeB ?? ik(hipB, k.ankB, THIGH, SHIN, k.bendB);
  const kneeF = k.kneeF ?? ik(hipF, k.ankF, THIGH, SHIN, k.bendF);
  const leg = (hip: Pt, knee: Pt, ank: Pt, deg: number, color: string) => (
    <HoseLeg hip={hip} knee={knee} ankle={ank} toe={1} footDeg={deg} width={17} color={color} w={w * 0.9} off={off} ht={htFor(color)} />
  );
  const SB: Pt = [-SH[0], SH[1]];
  const SF: Pt = [SH[0], SH[1]];
  const arm = (s: Pt, a: ArmSpec, color: string) => <Arm sh={s} a={a} width={19} color={color} w={w} off={off} cuff={null} handR={10.5} ht={htFor(color)} />;

  const hem = sit ? -114 : -66;
  const tabard = `M-31,-208 L31,-208 Q41,-184 37,-150 L40,${hem} L-40,${hem} L-37,-150 Q-41,-184 -31,-208Z`;
  const slung = k.spear === "slung";
  const spear = k.spear && k.spear !== "slung" ? k.spear : null;
  // slung across the back at a steady ~30° whatever the lean
  const slungSpear: SpearSpec = { grip: [-8, -200], deg: -30 - k.lean, up: 230, down: 110 };
  // the flag flies on the forward side of the shaft (it hangs below a levelled spear)
  const flag =
    banner && spear ? (
      <g transform="scale(-1,1)">
        <Banner city={city} top={-spear.up} w={w} off={off} phase={phase} id={id} />
      </g>
    ) : undefined;
  const upper = `translate(${fmt(k.bx)},${fmt(k.by)}) rotate(${fmt(k.lean)} 0 ${HIP_Y})`;
  const headT = `translate(${HEAD[0]},${HEAD[1]}) rotate(${fmt(k.headRot)})`;
  const shout = pose === "charge" || pose === "cheer";
  const carry = pose === "carryBucket";
  const herald = pose === "herald";
  // in "stand" and "cheer" the spear is held in front of the body; on the shoulder / levelled it goes behind the front arm
  const spearBehind = pose === "sit" || pose === "march";

  const scroll = herald ? (
    <g>
      <Plate d={`M${HERALD_SCROLL.x - 4},-232 L${HERALD_SCROLL.x + HERALD_SCROLL.width + 4},-232 L${HERALD_SCROLL.x + HERALD_SCROLL.width + 4},-66 L${HERALD_SCROLL.x - 4},-66Z`} fill={ink.paper} w={w} off={off} />
      <rect x={HERALD_SCROLL.x + HERALD_SCROLL.width * 0.55} y={-232} width={HERALD_SCROLL.width * 0.45 + 4} height={166} fill="url(#ht-khaki)" opacity={0.3} />
      {[-236, -64].map((ry) => (
        <Plate key={ry} d={`M${HERALD_SCROLL.x - 12},${ry - 9} L${HERALD_SCROLL.x + HERALD_SCROLL.width + 12},${ry - 9} L${HERALD_SCROLL.x + HERALD_SCROLL.width + 12},${ry + 9} L${HERALD_SCROLL.x - 12},${ry + 9}Z`} fill={ink.mustard} w={w * 0.85} off={off * 0.5} />
      ))}
      {scrollText && scrollText.length > 0 ? (
        <g transform={dir < 0 ? `translate(${HERALD_SCROLL.x * 2 + HERALD_SCROLL.width},0) scale(-1,1)` : undefined}>
          {scrollText.map((t, i) => (
            <text
              key={i}
              x={HERALD_SCROLL.x + HERALD_SCROLL.width / 2}
              y={HERALD_SCROLL.y + 40 + i * 38}
              textAnchor="middle"
              fontFamily={bodyFont}
              fontWeight={700}
              fontSize={25}
              fill={ink.brick}
            >
              {t}
            </text>
          ))}
        </g>
      ) : (
        !lod && (
          <g stroke={ink.outline} strokeWidth={w * 0.5} strokeLinecap="round" opacity={0.75}>
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M${HERALD_SCROLL.x + 12},${-200 + i * 26} L${HERALD_SCROLL.x + HERALD_SCROLL.width - 12 - (i % 2) * 18},${-200 + i * 26}`} />
            ))}
          </g>
        )
      )}
    </g>
  ) : null;

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {sit && seat && (
        <g>
          <Plate d={`M-70,${SOLDIER_SEAT_Y} L104,${SOLDIER_SEAT_Y} L104,0 L-70,0Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
          <path d={`M-70,${SOLDIER_SEAT_Y + 4} L104,${SOLDIER_SEAT_Y + 4} M18,${SOLDIER_SEAT_Y + 4} L18,0`} stroke={ink.outline} strokeWidth={w * 0.5} opacity={0.6} />
        </g>
      )}
      {(pose === "charge" || pose === "march") && !lod && (
        <g opacity={0.85}>
          <Motion d="M-96,-220 l-40,0 M-90,-180 l-56,0 M-100,-140 l-34,0" w={w} />
        </g>
      )}
      {/* slung spear behind everything */}
      {slung && (
        <g transform={upper}>
          <Spear s={slungSpear} w={w} off={off} />
        </g>
      )}
      {leg(hipB, kneeB, k.ankB, k.footB, look.hoseB)}
      {leg(hipF, kneeF, k.ankF, k.footF, look.hoseF)}
      <g transform={upper}>
        {spear && spearBehind && <Spear s={spear} w={w} off={off} banner={flag} />}
        {carry && (
          <ParentScale.Provider value={screen}>
            <Bucket x={CARRY_BUCKET[0]} y={CARRY_BUCKET[1]} scale={CARRY_BUCKET_SCALE} swing={Math.sin(phase * Math.PI * 4) * 0.15} />
          </ParentScale.Provider>
        )}
        {!herald && arm(SB, k.armB, look.sleeveB)}
        <Neck headY={HEAD[1]} ry={34} collarY={-202} hw={10} w={w} off={off} />
        {/* tabard: back half, front half, the Bologna cross */}
        <defs>
          <clipPath id={`${id}-tb`}>
            <path d={tabard} />
          </clipPath>
        </defs>
        <Plate d={tabard} fill={look.tabardB} w={w} off={off} ht={htFor(look.tabardB)} htOpacity={0.25} />
        <g clipPath={`url(#${id}-tb)`}>
          <g transform={`translate(${off},${off * 0.7})`}>
            {look.tabardF !== look.tabardB && <rect x={0} y={-212} width={60} height={160} fill={look.tabardF} />}
            {look.cross && (
              <>
                <rect x={-9} y={-212} width={18} height={160} fill={ink.brick} />
                <rect x={-50} y={-178} width={100} height={18} fill={ink.brick} />
              </>
            )}
            <rect x={18} y={-212} width={40} height={160} fill="url(#ht-navy)" opacity={0.3} />
          </g>
        </g>
        <path d={tabard} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
        {look.tabardF !== look.tabardB && <path d={`M0,-208 L0,${hem}`} stroke={ink.outline} strokeWidth={w * 0.5} />}
        {/* belt and buckle */}
        <Plate d="M-38,-132 L38,-132 L38,-120 L-38,-120Z" fill={ink.outline} w={w * 0.5} off={0} />
        <rect x={-7} y={-134} width={14} height={16} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} />
        {slung && <path d="M-30,-204 L30,-128" stroke={ink.outline} strokeWidth={7} strokeLinecap="round" />}
        {/* head */}
        <g transform={headT}>
          <HeadShape rx={30} ry={34} w={w} off={off} />
          <SoldierFace ex={expression} w={w} off={off} lod={lod} shout={shout} variant={variant} />
          <KettleHat w={w} off={off} lod={lod} />
        </g>
        {spear && !spearBehind && <Spear s={spear} w={w} off={off} banner={flag} />}
        {/* the herald's arms go behind the scroll; only his hands grip the rollers in front */}
        {herald && arm(SB, k.armB, look.sleeveB)}
        {herald && arm(SF, k.armF, look.sleeveF)}
        {scroll}
        {herald ? (
          <>
            <Hand at={k.armB.hand} deg={-90} shape="grip" w={w} off={off} r={10.5} />
            <Hand at={k.armF.hand} deg={-90} shape="grip" w={w} off={off} r={10.5} />
          </>
        ) : (
          arm(SF, k.armF, look.sleeveF)
        )}
      </g>
      {pose === "tiptoe" && !lod && (
        <g>
          <Motion d={`M${fmt(k.ankF[0] + 34)},${fmt(k.ankF[1] - 8)} q10,6 6,18`} w={w} />
          <Motion d={`M${fmt(k.ankB[0] - 26)},${fmt(k.ankB[1] + 6)} q-8,-4 -6,-14`} w={w} />
        </g>
      )}
      {pose === "cheer" && !lod && (
        <g>
          <Motion d="M-104,-300 q-14,10 -10,26 M118,-300 q14,10 10,26" w={w} />
        </g>
      )}
    </g>
  );
};
