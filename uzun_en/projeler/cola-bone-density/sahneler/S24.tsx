// Sahne 24 — bölüm kartı: asit mi kafein mi.
import React from "react";
import { BolumKarti, SP, Hap, RENK, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/26", kirp: [420, 260, 1620, 1060] },
  { gorsel: "tam/27", kirp: [180, 100, 1460, 1060] },
  { gorsel: "tam/29", kirp: [0, 100, 1160, 970] },
];

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 18 }}>
        {[{ metin: "INSIDE THE BODY", renk: RENK.yesil, bas: K(1, "inside") }].map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al }}>
              <Hap metin={o.metin} renk={o.renk} boyut={28} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S24;
