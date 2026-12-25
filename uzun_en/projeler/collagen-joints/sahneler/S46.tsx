// Sahne 46 — bölüm kartı: kolajeni adil deneme (PART 6).
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/47", kirp: [1040, 240, 1640, 690] },
  { gorsel: "tam/48", kirp: [240, 200, 1390, 1062] },
  { gorsel: "tam/49", kirp: [150, 160, 1190, 940] },
];

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(2, "five");
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {[1, 2, 3, 4, 5].map((n, i) => {
        const [sc, al] = pop(t, bas + i * 0.13, 0.4);
        return (
          <div key={n} style={{ position: "absolute", left: 140 + i * 100, top: 790, width: 72, height: 72, borderRadius: "50%",
            background: RENK.lacivert, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: ANTON, fontSize: 38, transform: `scale(${sc})`, opacity: al }}>{n}</div>
        );
      })}
    </>
  );
};

export default S46;
