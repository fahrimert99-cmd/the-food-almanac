// Sahne 5 — bölüm kartı: nişastalı sebze.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [100, 40, 1290, 932] },
  { gorsel: "tam/07", kirp: [90, 170, 1130, 950] },
  { gorsel: "tam/08", kirp: [150, 190, 870, 730] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const hap = [
    { bas: K(0, "like bread"), metin: "LIKE BREAD OR RICE" },
    { bas: K(1, "how much"), metin: "PORTION MATTERS" },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, display: "flex", gap: 20 }}>
        {hap.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik,
              border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "12px 28px", fontFamily: INTER, fontWeight: 800,
              fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>{h.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S05;
