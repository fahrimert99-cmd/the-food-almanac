import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Kart görselleri: tavada ısıtma ve fırındaki sandviç (fırın üstündeki sahte yazı kırpım dışında)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/40", kirp: [140, 330, 940, 930] },
  { gorsel: "tam/42", kirp: [690, 300, 1290, 750] },
];

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 22 }}>
        {[{ ifade: "cured", metin: "CURED" }, { ifade: "uncured", metin: "UNCURED" }].map((o) => {
          const [sc, al] = pop(t, K(1, o.ifade), 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 12,
              background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 28px 10px 20px",
              fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.murekkep }}>
              <span style={{ width: 18, height: 18, borderRadius: "50%", background: RENK.mercan }} />
              {o.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S37;
