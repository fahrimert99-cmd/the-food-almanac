// Sahne 45 — bölüm kartı: kemikler için beş adım.
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const bas = kelimeZamani(s)(1, "five things");
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/46", kirp: [180, 300, 1180, 1050] },
        { gorsel: "tam/51", kirp: [120, 160, 1100, 895] },
        { gorsel: "tam/54", kirp: [140, 130, 1140, 880] },
      ]} />
      {[1, 2, 3, 4, 5].map((n, i) => {
        const [sc, al] = pop(t, bas + i * 0.14, 0.45);
        return (
          <div key={n} style={{ position: "absolute", left: 140 + i * 96, top: 810, width: 70, height: 70, borderRadius: "50%",
            background: RENK.koyuYesil, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: ANTON, fontSize: 36, opacity: al, transform: `scale(${sc})` }}>{n}</div>
        );
      })}
    </>
  );
};

export default S45;
