// Sahne 25 — bölüm kartı: chia ve kan şekeri (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/26", kirp: [330, 250, 1290, 970] },
  { gorsel: "tam/28", kirp: [380, 260, 1340, 980] },
  { gorsel: "tam/30", kirp: [180, 340, 980, 940] },
];
const SURELER = [
  { ifade: "one meal", metin: "ONE MEAL", renk: RENK.altin },
  { ifade: "many months", metin: "MANY MONTHS", renk: RENK.yesil },
];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 24 }}>
        {SURELER.map((o) => {
          const [sc, al] = pop(t, K(1, o.ifade), 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${o.renk}`,
              borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2,
              color: RENK.murekkep, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{o.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S25;
