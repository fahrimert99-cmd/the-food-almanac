// Sahne 56 — özet kartı.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop, sol } from "../kutuphane";

// Zamanlı hap (x,y = merkez)
const Pil: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.yesil, boyut = 34, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};
const G: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/57", kirp: [220, 90, 1180, 810] },
  { gorsel: "tam/58", kirp: [120, 240, 1120, 990] },
  { gorsel: "tam/59", kirp: [360, 150, 1320, 870] },
];

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={G} />
      <Pil t={t} bas={K(0, "recap")} metin="LET'S RECAP" renk={RENK.altin} x={290} y={820} boyut={30} />
    </>
  );
};

export default S56;
