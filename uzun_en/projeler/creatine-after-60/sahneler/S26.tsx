// Sahne 26 — bölüm kartı: kemik ve hafıza.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "bones"), metin: "BONES ?", renk: RENK.lacivert },
    { bas: K(0, "memory"), metin: "MEMORY ?", renk: RENK.lacivert },
    { bas: K(1, "need care"), metin: "NEEDS CARE", renk: RENK.mercan },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/33", kirp: [80, 180, 1200, 1020] },
        { gorsel: "tam/28", kirp: [80, 90, 1227, 950] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 810, display: "flex", gap: 20 }}>
        {haplar.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ opacity: al, transform: `scale(${sc})`, background: RENK.kagitAcik,
              border: `3px solid ${h.renk}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
              fontSize: 30, letterSpacing: 2, color: h.renk, whiteSpace: "nowrap" }}>{h.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S26;
