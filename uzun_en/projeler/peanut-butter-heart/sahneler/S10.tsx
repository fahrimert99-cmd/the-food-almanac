// Sahne 10 — bölüm kartı: "Up to 32 years of diet" (PART 2).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/15", kirp: [520, 270, 1100, 705] },
  { gorsel: "tam/11", kirp: [1080, 0, 1920, 630] },
  { gorsel: "tam/12", kirp: [140, 180, 1100, 900] },
];

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const HAPLAR = [
    { bas: K(0, "Harvard"), metin: "HARVARD RESEARCHERS" },
    { bas: K(0, "three large groups"), metin: "3 LARGE GROUPS" },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 20 }}>
        {HAPLAR.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik,
              border: `3px solid ${RENK.koyuYesil}`, borderRadius: 999, padding: "10px 26px", fontFamily: INTER, fontWeight: 800,
              fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{o.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S10;
