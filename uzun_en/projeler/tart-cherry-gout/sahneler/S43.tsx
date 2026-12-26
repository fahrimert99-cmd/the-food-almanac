// Sahne 43 — bölüm kartı: "Count the glass" (PART 7).
import React from "react";
import { BolumKarti, Hap, SP, kelimeZamani, RENK, pop, sol } from "../kutuphane";

// zamanlı hap (x,y = merkez)
const ZHap: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number }> = ({ t, bas, bitis = 1e9, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a > 0 ? (
    <div style={{ position: "absolute", left: x, top: y, opacity: a, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  ) : null;
};

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/44", kirp: [110, 160, 1150, 940] },
  { gorsel: "tam/46", kirp: [440, 160, 1480, 940] },
  { gorsel: "tam/48", kirp: [540, 90, 1640, 915] },
];

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <ZHap t={t} bas={K(1, "your day")} metin="IN YOUR DAY?" x={290} y={820} />
    </>
  );
};

export default S43;
