// Sahne 5 — bölüm kartı: tohumda ne var (PART 1).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [400, 600, 1040, 1080] },
  { gorsel: "tam/07", kirp: [450, 280, 1290, 910] },
  { gorsel: "tam/08", kirp: [640, 420, 1280, 900] },
];
const UCLU = [
  { ifade: "omega three", metin: "OMEGA 3", renk: RENK.altin },
  { ifade: "lignans", metin: "LIGNANS", renk: RENK.yesil },
  { ifade: "fiber", metin: "FIBER", renk: RENK.koyuYesil },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 22 }}>
        {UCLU.map((o) => {
          const [sc, al] = pop(t, K(0, o.ifade), 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 12,
              background: RENK.kagitAcik, border: `3px solid ${o.renk}`, borderRadius: 999, padding: "10px 28px 10px 20px",
              fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.murekkep, whiteSpace: "nowrap" }}>
              <span style={{ width: 20, height: 20, borderRadius: "50%", background: o.renk }} />
              {o.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S05;
