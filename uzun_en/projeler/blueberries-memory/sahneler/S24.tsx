// Sahne 24 — bölüm kartı: "The pooled result" (PART 3).
import React from "react";
import { BolumKarti, RENK, SP, einout, ilerle, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/25", kirp: [130, 90, 850, 630] },
  { gorsel: "tam/26", kirp: [930, 270, 1710, 855] },
];

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  // dokuz nokta (dokuz deneme) "together" sözüyle bir araya gelir
  const p = einout(ilerle(t, K(1, "together"), 0.7));
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {Array.from({ length: 9 }, (_, i) => {
        const [sc, al] = pop(t, K(1, "researchers") + i * 0.06, 0.4);
        const x = 160 + i * (76 - 42 * p);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: 800, width: 40, height: 40, borderRadius: "50%",
            background: RENK.lacivert, border: `3px solid ${RENK.kagitAcik}`, opacity: al, transform: `scale(${sc})` }} />
        );
      })}
    </>
  );
};

export default S24;
