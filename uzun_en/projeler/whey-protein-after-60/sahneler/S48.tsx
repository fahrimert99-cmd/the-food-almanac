// Sahne 48 — bölüm kartı: uygulama adımları (PART 6).
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/49", kirp: [40, 280, 920, 940] },
  { gorsel: "tam/51", kirp: [310, 480, 1110, 1080] },
  { gorsel: "tam/52", kirp: [680, 250, 1240, 670] },
];

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(0, "simple way");
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {[1, 2, 3, 4].map((n, i) => {
        const [sc, al] = pop(t, bas + i * 0.3, 0.45);
        return (
          <div key={n} style={{ position: "absolute", left: 140 + i * 110, top: 790, width: 76, height: 76, borderRadius: "50%",
            background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, display: "flex", alignItems: "center",
            justifyContent: "center", fontFamily: ANTON, fontSize: 38, color: RENK.lacivert, transform: `scale(${sc})`, opacity: al }}>{n}</div>
        );
      })}
    </>
  );
};

export default S48;
