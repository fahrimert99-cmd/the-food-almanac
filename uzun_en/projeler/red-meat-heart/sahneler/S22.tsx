// Sahne 22 — bölüm kartı: etin yerine ne geliyor? (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/23", kirp: [60, 540, 900, 1070] },
  { gorsel: "tam/24", kirp: [200, 200, 1400, 1080] },
  { gorsel: "tam/25", kirp: [200, 200, 1400, 1080] },
];

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(0, "only watch"), metin: "STUDIES: WATCH", renk: "#787882" },
    { bas: K(1, "change what"), metin: "TRIALS: CHANGE + MEASURE", renk: RENK.yesil },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 18 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${o.renk}`,
              borderRadius: 999, padding: "10px 26px", whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800, fontSize: 27,
              color: RENK.murekkep }}>{o.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S22;
