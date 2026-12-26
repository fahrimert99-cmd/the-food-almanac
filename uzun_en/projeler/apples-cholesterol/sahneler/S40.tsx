// Sahne 40 — bölüm kartı: beş elma alışkanlığı.
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/41", kirp: [150, 200, 1030, 860] },
  { gorsel: "tam/42", kirp: [560, 330, 1400, 960] },
  { gorsel: "tam/43", kirp: [90, 330, 950, 975] },
];

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(1, "five");
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 24 }}>
        {[1, 2, 3, 4, 5].map((n) => {
          const [sc, al] = pop(t, bas + (n - 1) * 0.16, 0.45);
          return (
            <div key={n} style={{ width: 74, height: 74, borderRadius: "50%", background: RENK.koyuYesil, color: "#fff", display: "flex",
              alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 40, opacity: al, transform: `scale(${sc})` }}>{n}</div>
          );
        })}
      </div>
    </>
  );
};

export default S40;
