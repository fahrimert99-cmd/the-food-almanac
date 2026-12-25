// Sahne 33 — bölüm kartı PART 5 "Maybe, a little": mucize ile para israfı arasında.
import React from "react";
import { BolumKarti, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/34", kirp: [240, 190, 880, 670] },
  { gorsel: "tam/36", kirp: [360, 270, 1400, 1050] },
  { gorsel: "tam/35", kirp: [800, 200, 1640, 830] },
];

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAra = K(1, "Somewhere"), tMucize = K(1, "miracle cure"), tIsraf = K(1, "waste of money");
  const pc = eout(ilerle(t, tAra, 0.6));
  const [sn, an] = pop(t, tIsraf + 0.45, 0.6);
  const uc = (bas: number, metin: string, x: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 840, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        fontFamily: INTER, fontWeight: 800, fontSize: 27, letterSpacing: 2, color: RENK.lacivert, whiteSpace: "nowrap" }}>{metin}</div>
    );
  };
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {/* iki uç arasında çizgi */}
      <div style={{ position: "absolute", left: 160, top: 806, width: 700 * pc, height: 8, borderRadius: 8, background: RENK.lacivert, opacity: 0.35 }} />
      {pc > 0 && [160, 860].map((x, i) => (
        <div key={x} style={{ position: "absolute", left: x - 13, top: 797, width: 26, height: 26, borderRadius: "50%",
          background: i ? RENK.mercan : RENK.yesil, opacity: eout(ilerle(t, i ? tIsraf : tMucize, 0.4)) }} />
      ))}
      <div style={{ position: "absolute", left: 510, top: 810, width: 40, height: 40, borderRadius: "50%", background: RENK.altin,
        border: "5px solid #fff", transform: `translate(-50%, -50%) scale(${sn})`, opacity: an }} />
      {uc(tMucize, "MIRACLE CURE", 250)}
      {uc(tIsraf, "WASTE OF MONEY", 760)}
    </>
  );
};

export default S33;
