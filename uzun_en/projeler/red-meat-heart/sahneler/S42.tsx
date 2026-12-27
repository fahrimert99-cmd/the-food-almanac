// Sahne 42 — bölüm kartı: 60 yaş sonrası kas.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/43", kirp: [60, 580, 700, 1060] },
  { gorsel: "tam/45", kirp: [680, 240, 1360, 750] },
  { gorsel: "tam/46", kirp: [1280, 260, 1840, 680] },
];

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(1, "lose muscle"), metin: "LESS RED MEAT = LESS MUSCLE?", renk: RENK.mercan },
    { bas: K(2, "Not if"), metin: "NOT IF YOU REPLACE THE PROTEIN", renk: RENK.yesil },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {ogeler.map((o, i) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        return (
          <div key={i} style={{ position: "absolute", left: 140, top: 770 + i * 88, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
            fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep, background: RENK.kagitAcik,
            border: `3px solid ${o.renk}`, borderRadius: 999, padding: "12px 30px", whiteSpace: "nowrap" }}>{o.metin}</div>
        );
      })}
    </>
  );
};

export default S42;
