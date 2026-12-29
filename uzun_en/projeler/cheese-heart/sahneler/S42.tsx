// Sahne 42 — bölüm kartı: tuz ve etiket (PART 6).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/43", kirp: [160, 170, 1180, 935] },
  { gorsel: "tam/44", kirp: [460, 170, 1500, 950] },
  { gorsel: "tam/45", kirp: [160, 150, 1120, 870] },
];

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [a, aa] = pop(t, K(1, "sodium"), 0.5);
  const [b, ba] = pop(t, K(1, "blood pressure"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 20, alignItems: "center" }}>
        <div style={{ opacity: aa, transform: `scale(${a})` }}><Hap metin="SODIUM" renk={RENK.mercan} /></div>
        <div style={{ opacity: ba, transform: `scale(${b})` }}><Hap metin="BLOOD PRESSURE" renk={RENK.altin} /></div>
      </div>
    </>
  );
};

export default S42;
