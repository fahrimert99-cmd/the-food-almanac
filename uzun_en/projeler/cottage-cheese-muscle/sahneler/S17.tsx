// Sahne 17 — bölüm kartı (PART 2): on iki hafta sonra.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/19", kirp: [620, 340, 1020, 640] },
  { gorsel: "tam/20", kirp: [1100, 480, 1780, 990] },
  { gorsel: "tam/21", kirp: [560, 300, 1360, 900] },
];

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "bedtime protein"), metin: "BEDTIME PROTEIN", renk: RENK.altin },
    { bas: K(0, "lifting weights"), metin: "LIFTING WEIGHTS", renk: RENK.yesil },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 18 }}>
        {haplar.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${h.renk}`,
              borderRadius: 999, padding: "10px 26px", fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.murekkep, whiteSpace: "nowrap" }}>
              {h.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S17;
