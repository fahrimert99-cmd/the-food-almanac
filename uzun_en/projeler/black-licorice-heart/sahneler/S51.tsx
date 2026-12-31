// Sahne 51 — bölüm kartı: güvenli tüketim, beş adım.
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/52", kirp: [500, 450, 1620, 1000] },
  { gorsel: "tam/54", kirp: [380, 160, 1560, 1045] },
  { gorsel: "tam/57", kirp: [960, 140, 1680, 930] },
];

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {[1, 2, 3, 4, 5].map((n, i) => {
        const [sc, al] = pop(t, K(1, "five") + i * 0.18, 0.45);
        return (
          <div key={n} style={{ position: "absolute", left: 140 + i * 112, top: 790, width: 82, height: 82, borderRadius: "50%",
            transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, boxSizing: "border-box",
            display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 40, color: RENK.lacivert }}>{n}</div>
        );
      })}
    </>
  );
};

export default S51;
