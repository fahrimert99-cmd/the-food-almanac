// Sahne 7 — bölüm kartı: sindirim (PART 1).
import React from "react";
import { BolumKarti, Hap, Ikon, IkonYol, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/10", kirp: [380, 90, 1460, 900] },
  { gorsel: "tam/11", kirp: [60, 150, 1100, 930] },
  { gorsel: "tam/08", kirp: [240, 180, 1240, 930] },
];

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(0, "powder"), 0.5);
  const [s2, a2] = pop(t, K(0, "knee"), 0.5);
  const p = eout(ilerle(t, K(0, "straight"), 0.6));
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${s1})`, opacity: a1 }}>
        <Hap metin="POWDER" renk={RENK.altin} boyut={30} />
      </div>
      <div style={{ position: "absolute", left: 370, top: 817, width: 260 * p, borderTop: `6px dashed ${RENK.lacivert}` }} />
      <div style={{ position: "absolute", left: 660, top: 790, transform: `scale(${s2})`, opacity: a2 }}>
        <Hap metin="KNEE" renk={RENK.mercan} boyut={30} />
      </div>
      <Ikon t={t} bas={K(1, "doesn't")} ad="carpi" x={500} y={820} boyut={88} zemin={RENK.mercan} />
    </>
  );
};

export default S07;
