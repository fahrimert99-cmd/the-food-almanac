// Sahne 5 — bölüm kartı: gut nedir.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [180, 200, 1140, 920] },
  { gorsel: "tam/07", kirp: [580, 260, 1660, 1070] },
  { gorsel: "tam/08", kirp: [60, 150, 1240, 1035] },
];

const ISLER = [["walking", "WALKING"], ["sleeping", "SLEEPING"], ["sock", "WEARING A SOCK"]];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 18 }}>
        {ISLER.map(([ifade, metin]) => {
          const [sc, al] = pop(t, K(1, ifade), 0.5);
          return (
            <div key={metin} style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik,
              border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "12px 28px", fontFamily: INTER, fontWeight: 800,
              fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S05;
