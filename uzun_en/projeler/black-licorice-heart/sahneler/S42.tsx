import React from "react";
import { BolumKarti, Hap, SP, kelimeZamani, pop, sol, RENK } from "../kutuphane";

// Merkezden konumlanan, zamanlı hap
const H: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number }> = ({ t, bas, bitis = 1e9, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={RENK.altin} />
    </div>
  );
};

// Bölüm kartı: ilaçlar.
const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/43", kirp: [590, 560, 1110, 950] },
        { gorsel: "tam/44", kirp: [620, 230, 1640, 995] },
        { gorsel: "tam/46", kirp: [470, 170, 1470, 920] },
      ]} />
      <H t={t} bas={K(0, "medicine every day")} metin="DAILY MEDICINE?" x={300} y={790} />
    </>
  );
};
export default S42;
