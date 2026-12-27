// Sahne 28 — bölüm kartı: "Why both can be true" (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/29", kirp: [200, 345, 920, 885] },
  { gorsel: "tam/30", kirp: [300, 140, 1100, 740] },
  { gorsel: "tam/32", kirp: [190, 300, 1150, 1020] },
];

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(0, "clear benefit"), metin: "TRIAL: CLEAR BENEFIT", renk: RENK.yesil },
    { bas: K(0, "so mixed"), metin: "SURVEYS: MIXED", renk: RENK.altin },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 24 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 12, whiteSpace: "nowrap",
              background: RENK.kagitAcik, border: `3px solid ${o.renk}`, borderRadius: 999, padding: "10px 26px 10px 18px",
              fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>
              <span style={{ width: 20, height: 20, borderRadius: "50%", background: o.renk }} />
              {o.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S28;
