// Sahne 9 — bölüm kartı: eski kural (PART 1).
import React from "react";
import { BolumKarti, IkonYol, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/11", kirp: [1095, 270, 1775, 780] },
  { gorsel: "tam/12", kirp: [520, 650, 1080, 1070] },
  { gorsel: "tam/10", kirp: [200, 350, 960, 920] },
];

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [{ ifade: "nuts", metin: "NUTS" }, { ifade: "popcorn", metin: "POPCORN" }];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 20 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, K(0, o.ifade), 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 12,
              background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "8px 28px 8px 14px",
              fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.murekkep }}>
              <span style={{ width: 38, height: 38, borderRadius: "50%", background: RENK.mercan, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IkonYol ad="carpi" boyut={24} renk="#fff" kalinlik={7} />
              </span>
              {o.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S09;
