import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, offFor, Plate, strokeFor, useScreenScale } from "./shared";
import { Hand, useLn } from "./human";

/**
 * Ep 5 beat 8: the Pope (behind Bologna) and the Emperor (behind Modena), drawn big and stylized like chess pieces:
 * a turned plinth, a bell-shaped robe body, a head and a crown. x,y = base centre of the plinth.
 * Scale 1 = about 660 px tall. The Pope faces right by default, the Emperor left, so they square off.
 */

export type ChessFigureProps = {
  x: number;
  y: number;
  /** 1 = about 660 px tall to the cross on the crown, 320 px wide at the plinth. */
  scale?: number;
  facing?: "left" | "right";
  /** Glaring (default) or a smug satisfied look. */
  mood?: "glare" | "smug";
};

const HEAD_Y = -452;

/** Stacked chess-piece plinth: wide foot, a bead ring, a collar. */
const Plinth: React.FC<{ body: string; ring: string; w: number; off: number; lod: boolean }> = ({ body, ring, w, off, lod }) => (
  <g>
    <Plate d="M-160,0 Q-166,-26 -140,-34 L140,-34 Q166,-26 160,0Z" fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
    <Plate d="M-138,-34 L138,-34 Q144,-48 126,-56 L-126,-56 Q-144,-48 -138,-34Z" fill={ring} w={w * 0.85} off={off * 0.5} />
    <Plate d="M-120,-56 L120,-56 Q118,-74 100,-80 L-100,-80 Q-118,-74 -120,-56Z" fill={body} w={w * 0.85} off={off * 0.5} />
    {!lod && <path d="M-120,-18 Q0,-8 120,-18" stroke={ink.paper} strokeWidth={4} fill="none" opacity={0.45} />}
  </g>
);

/** A face for a big head (rx ~46), eyes glancing toward +x. */
const BigFace: React.FC<{ w: number; mood: "glare" | "smug"; beard?: boolean; lod: boolean }> = ({ w, mood, beard, lod }) => {
  const ln = useLn(w);
  const k = ink.outline;
  return (
    <g>
      {!lod && (
        <>
          <circle cx={-26} cy={20} r={10} fill="url(#ht-brick)" />
          <circle cx={30} cy={20} r={10} fill="url(#ht-brick)" />
        </>
      )}
      {mood === "glare" ? (
        <>
          <path d="M-30,-2 L-6,-2 Q-18,12 -30,-2Z M8,-2 L32,-2 Q20,12 8,-2Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.5} />
          <circle cx={-12} cy={1.5} r={4} fill={k} />
          <circle cx={26} cy={1.5} r={4} fill={k} />
          {ln("M-32,-16 L-6,-6 M8,-6 L34,-16", 1.1)}
        </>
      ) : (
        <>
          {ln("M-30,2 Q-18,-6 -6,2 M8,2 Q20,-6 32,2", 1)}
          {ln("M-30,-18 Q-18,-24 -6,-18 M8,-18 Q20,-24 32,-18", 0.8)}
        </>
      )}
      <path d="M2,6 Q14,22 4,28" stroke={k} strokeWidth={w * 0.7} fill={ink.skin} strokeLinecap="round" />
      {!beard && (mood === "glare" ? ln("M-12,40 Q2,34 16,40", 0.8) : ln("M-10,36 Q4,44 18,34", 0.8))}
    </g>
  );
};

/** The Pope: a white bell robe with a brick mozzetta and a mustard pallium, the triple-crowned tiara, a papal cross staff. */
export const Pope: React.FC<ChessFigureProps> = ({ x, y, scale = 1, facing = "right", mood = "glare" }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.3;
  const dir = facing === "left" ? -1 : 1;
  const robe = "M-104,-80 Q-96,-200 -66,-300 Q-74,-360 -96,-392 Q-60,-414 0,-414 Q60,-414 96,-392 Q74,-360 66,-300 Q96,-200 104,-80Z";
  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <Plinth body={ink.brick} ring={ink.paper} w={w} off={off} lod={lod} />
      {/* papal cross staff, held in the back hand */}
      <Limb d="M-112,-80 L-112,-600" width={11} color={ink.mustard} w={w * 0.8} off={off * 0.5} />
      <path d="M-140,-560 L-84,-560 M-134,-584 L-90,-584 M-128,-606 L-96,-606" stroke={ink.outline} strokeWidth={w * 0.8 + 10} strokeLinecap="round" />
      <path d="M-140,-560 L-84,-560 M-134,-584 L-90,-584 M-128,-606 L-96,-606" stroke={ink.mustard} strokeWidth={10} strokeLinecap="round" />
      <Plate d={robe} fill={ink.paper} w={w} off={off} />
      <path d="M30,-400 Q60,-300 50,-200 Q70,-140 92,-80 L104,-80 Q96,-200 66,-300 Q74,-360 96,-392Z" fill="url(#ht-khaki)" opacity={0.5} />
      {!lod && <path d="M-50,-90 Q-46,-200 -30,-290 M40,-90 Q38,-200 26,-290" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" opacity={0.5} />}
      {/* pallium stole down the front, with crosses */}
      <Plate d="M-14,-400 L14,-400 L18,-90 L-18,-90Z" fill={ink.mustard} w={w * 0.85} off={off * 0.5} />
      {[-330, -250, -170].map((cy) => (
        <path key={cy} d={`M0,${cy - 12} L0,${cy + 12} M-9,${cy - 2} L9,${cy - 2}`} stroke={ink.brick} strokeWidth={6} />
      ))}
      {/* mozzetta (short cape) */}
      <Plate d="M-100,-392 Q-60,-420 0,-420 Q60,-420 100,-392 Q104,-346 84,-330 Q0,-312 -84,-330 Q-104,-346 -100,-392Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
      {!lod && [-60, -30, 0, 30, 60].map((bx) => <circle key={bx} cx={bx} cy={-332 + Math.abs(bx) * 0.12} r={3} fill={ink.paper} />)}
      {/* hands: back one gripping the staff, front one raised in blessing */}
      <Hand at={[-112, -300]} deg={-90} shape="grip" w={w} off={off} r={16} />
      <Limb d="M80,-350 L118,-300 L130,-370" width={34} color={ink.paper} w={w} off={off} />
      <Hand at={[132, -396]} deg={-90} shape="up" w={w} off={off} r={15} />
      {/* head */}
      <g transform={`translate(0,${HEAD_Y})`}>
        <Plate d={ell(0, 4, 46, 50)} fill={ink.skin} w={w} off={off} />
        <BigFace w={w} mood={mood} lod={lod} />
        {/* triple-crowned tiara (beehive) with a cross */}
        <Plate d="M-42,-26 Q-50,-120 0,-150 Q50,-120 42,-26 Q0,-36 -42,-26Z" fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.3} />
        {[-36, -74, -110].map((cy, i) => {
          const hw = 46 - i * 8;
          return (
            <g key={cy}>
              <Plate d={`M${-hw},${cy} Q0,${cy + 10} ${hw},${cy} L${hw - 2},${cy - 14} Q0,${cy - 4} ${-hw + 2},${cy - 14}Z`} fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
              {[-0.6, 0, 0.6].map((t) => (
                <path key={t} d={`M${fmt(t * hw - 5)},${cy - 12} L${fmt(t * hw)},${cy - 24} L${fmt(t * hw + 5)},${cy - 12}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} strokeLinejoin="round" />
              ))}
              {!lod && <circle cx={0} cy={cy - 4} r={4} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.3} />}
            </g>
          );
        })}
        <circle cx={0} cy={-152} r={9} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
        <path d="M0,-160 L0,-196 M-12,-182 L12,-182" stroke={ink.outline} strokeWidth={w * 0.8 + 8} strokeLinecap="round" />
        <path d="M0,-160 L0,-196 M-12,-182 L12,-182" stroke={ink.mustard} strokeWidth={8} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** The Emperor: a navy bell robe with an ermine cape, a closed imperial crown, an orb and sceptre, a big beard. */
export const Emperor: React.FC<ChessFigureProps> = ({ x, y, scale = 1, facing = "left", mood = "glare" }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.3;
  const dir = facing === "left" ? -1 : 1;
  const robe = "M-108,-80 Q-98,-200 -68,-300 Q-76,-360 -100,-392 Q-60,-414 0,-414 Q60,-414 100,-392 Q76,-360 68,-300 Q98,-200 108,-80Z";
  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <Plinth body={ink.navy} ring={ink.mustard} w={w} off={off} lod={lod} />
      {/* sceptre in the back hand */}
      <Limb d="M-116,-150 L-116,-560" width={11} color={ink.mustard} w={w * 0.8} off={off * 0.5} />
      <Plate d={ell(-116, -574, 16, 18)} fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
      <Plate d="M-116,-610 L-104,-592 L-116,-588 L-128,-592Z" fill={ink.mustard} w={w * 0.6} off={0} />
      <Plate d={robe} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.2} />
      <path d="M30,-400 Q62,-300 52,-200 Q72,-140 96,-80 L108,-80 Q98,-200 68,-300 Q76,-360 100,-392Z" fill="url(#ht-mustard)" opacity={0.25} />
      {/* mustard hem band and front trim */}
      <Plate d="M-108,-80 L108,-80 L104,-112 L-104,-112Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
      <Plate d="M-12,-330 L12,-330 L16,-112 L-16,-112Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
      {!lod && [-280, -230, -180, -140].map((cy) => <circle key={cy} cx={0} cy={cy} r={5} fill={ink.navy} />)}
      {/* ermine cape */}
      <Plate d="M-104,-392 Q-60,-422 0,-422 Q60,-422 104,-392 Q110,-340 88,-318 Q0,-298 -88,-318 Q-110,-340 -104,-392Z" fill={ink.paper} w={w} off={off} />
      {[-70, -40, -10, 22, 54, 80, -56, -24, 8, 40, 68].map((ex, i) => {
        const ey = i < 6 ? -384 + Math.abs(ex) * 0.1 : -346 + Math.abs(ex) * 0.12;
        return <path key={i} d={`M${ex},${ey} l-4,10 M${ex},${ey} l0,12 M${ex},${ey} l4,10`} stroke={ink.outline} strokeWidth={3.4} strokeLinecap="round" />;
      })}
      {/* hands: back one on the sceptre, front one holding up the orb */}
      <Hand at={[-116, -300]} deg={-90} shape="grip" w={w} off={off} r={16} />
      <Limb d="M80,-350 L116,-296 L118,-340" width={34} color={ink.navy} w={w} off={off} ht="ht-navy" />
      <Plate d={ell(118, -384, 30, 30)} fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.3} />
      <path d="M88,-384 Q118,-374 148,-384 M118,-414 L118,-354" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" />
      <path d="M118,-414 L118,-444 M106,-432 L130,-432" stroke={ink.outline} strokeWidth={w * 0.6 + 7} strokeLinecap="round" />
      <path d="M118,-414 L118,-444 M106,-432 L130,-432" stroke={ink.mustard} strokeWidth={7} strokeLinecap="round" />
      <Hand at={[118, -350]} deg={-90} shape="cup" w={w} off={off} r={15} />
      {/* head */}
      <g transform={`translate(0,${HEAD_Y})`}>
        <Plate d={ell(0, 4, 46, 50)} fill={ink.skin} w={w} off={off} />
        <BigFace w={w} mood={mood} beard lod={lod} />
        {/* big forked beard and moustache */}
        <path d="M-46,8 Q-50,70 -14,96 L0,82 L14,96 Q50,70 46,8 Q36,34 22,30 Q8,24 0,30 Q-8,24 -22,30 Q-36,34 -46,8Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={w * 0.7} strokeLinejoin="round" />
        <path d="M-26,32 Q-12,20 0,28 Q12,20 28,32 Q14,34 0,34 Q-14,34 -26,32Z" fill={ink.outline} />
        {!lod && <path d="M-24,52 Q-20,70 -10,82 M24,52 Q20,70 10,82 M0,44 L0,74" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" opacity={0.6} />}
        {/* closed imperial crown: plates, an arch and a cross */}
        <Plate d="M-48,-26 L-50,-90 L50,-90 L48,-26 Q0,-36 -48,-26Z" fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.3} />
        {[-50, -16, 18].map((px) => (
          <path key={px} d={`M${px},-90 L${px + 16},-112 L${px + 32},-90`} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
        ))}
        <path d="M-40,-90 Q0,-150 40,-90" fill="none" stroke={ink.outline} strokeWidth={w * 0.6 + 8} />
        <path d="M-40,-90 Q0,-150 40,-90" fill="none" stroke={ink.mustard} strokeWidth={8} />
        <path d="M-16,-32 L-16,-88 M16,-32 L16,-88" stroke={ink.outline} strokeWidth={w * 0.5} />
        {!lod && [-32, 0, 32].map((gx) => <circle key={gx} cx={gx} cy={-58} r={6} fill={gx === 0 ? ink.brick : ink.navy} stroke={ink.outline} strokeWidth={w * 0.35} />)}
        <path d="M0,-120 L0,-156 M-12,-142 L12,-142" stroke={ink.outline} strokeWidth={w * 0.8 + 8} strokeLinecap="round" />
        <path d="M0,-120 L0,-156 M-12,-142 L12,-142" stroke={ink.mustard} strokeWidth={8} strokeLinecap="round" />
      </g>
    </g>
  );
};
