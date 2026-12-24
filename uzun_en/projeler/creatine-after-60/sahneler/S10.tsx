// Sahne 10 — bölüm kartı: kreatin + ağırlık çalışması.
import React from "react";
import { ANTON, BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/12", kirp: [440, 200, 1480, 980] },
  { gorsel: "tam/13", kirp: [80, 30, 1500, 1095] },
  { gorsel: "tam/15", kirp: [580, 620, 1180, 1070] },
];

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 18 }}>
        {[{ bas: K(0, "take"), metin: "CREATINE", renk: RENK.altin }, { bas: K(0, "train"), metin: "TRAINING", renk: RENK.yesil }].map((o, i) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <React.Fragment key={o.metin}>
              {i > 0 && <span style={{ opacity: al, fontFamily: ANTON, fontSize: 48, color: RENK.altin }}>+</span>}
              <div style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin={o.metin} renk={o.renk} boyut={32} /></div>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

export default S10;
