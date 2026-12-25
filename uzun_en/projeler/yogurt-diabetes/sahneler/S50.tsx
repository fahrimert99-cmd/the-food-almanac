// Sahne 50 — bölüm kartı: kimler dikkat etmeli.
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
  { gorsel: "tam/51", kirp: [180, 240, 980, 840] },
  { gorsel: "tam/52", kirp: [460, 250, 1390, 948] },
  { gorsel: "tam/53", kirp: [390, 60, 1310, 750] },
];

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={G} />
      <Pil t={t} bas={K(0, "cautions")} metin="A FEW CAUTIONS" renk={RENK.mercan} x={330} y={820} boyut={30} />
    </>
  );
};

export default S50;
