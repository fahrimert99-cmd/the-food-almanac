// Sahne 8 — bölüm kartı: iki sayı (PART 1).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/11", kirp: [330, 470, 870, 875] },
  { gorsel: "tam/10", kirp: [620, 480, 1140, 870] },
  { gorsel: "tam/09", kirp: [520, 80, 960, 410] },
];

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", alignItems: "center", gap: 22 }}>
        {[["TOP NUMBER", RENK.mercan], ["BOTTOM NUMBER", RENK.yesil]].map(([m, r], i) => {
          const [sc, al] = pop(t, K(0, "the numbers") + i * 0.3, 0.5);
          return (
            <div key={m} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${r}`,
              borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2,
              color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{m}</div>
          );
        })}
      </div>
    </>
  );
};

export default S08;
