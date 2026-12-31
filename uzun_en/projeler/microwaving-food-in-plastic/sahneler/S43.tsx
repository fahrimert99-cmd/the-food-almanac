// Sahne 43 — bölüm kartı: beş kolay alışkanlık.
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/44", kirp: [120, 300, 1040, 990] },
  { gorsel: "tam/45", kirp: [330, 540, 970, 1020] },
  { gorsel: "tam/47", kirp: [500, 130, 1540, 910] },
];

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 22 }}>
        {[1, 2, 3, 4, 5].map((n) => {
          const [sc, al] = pop(t, K(1, "five easy") + (n - 1) * 0.12, 0.45);
          return (
            <div key={n} style={{ width: 76, height: 76, borderRadius: "50%", background: RENK.koyuYesil, color: "#fff", display: "flex",
              alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 40, transform: `scale(${sc})`, opacity: al }}>{n}</div>
          );
        })}
      </div>
    </>
  );
};

export default S43;
