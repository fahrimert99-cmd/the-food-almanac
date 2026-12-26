// Sahne 41 — bölüm kartı: beş domates alışkanlığı.
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/42", kirp: [120, 240, 1240, 1080] },
  { gorsel: "tam/43", kirp: [500, 120, 1700, 1020] },
  { gorsel: "tam/45", kirp: [360, 120, 1560, 1020] },
];

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(1, "five");
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 22 }}>
        {[1, 2, 3, 4, 5].map((n) => {
          const [sc, al] = pop(t, bas + (n - 1) * 0.13, 0.4);
          return (
            <div key={n} style={{ width: 74, height: 74, borderRadius: "50%", background: n % 2 ? RENK.yesil : RENK.koyuYesil, color: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 38, opacity: al,
              transform: `scale(${sc})` }}>{n}</div>
          );
        })}
      </div>
    </>
  );
};

export default S41;
