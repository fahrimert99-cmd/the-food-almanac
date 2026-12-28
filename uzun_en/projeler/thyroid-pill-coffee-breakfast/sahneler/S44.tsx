// Sahne 44 — bölüm kartı: "A simple timing plan"; altında beş adım noktası.
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/45", kirp: [160, 280, 1040, 940] },
  { gorsel: "tam/46", kirp: [110, 175, 1150, 955] },
  { gorsel: "tam/47", kirp: [80, 110, 1130, 898] },
];

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(1, "five steps");
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {[1, 2, 3, 4, 5].map((n, i) => {
        const [sc, al] = pop(t, bas + i * 0.13, 0.4);
        return (
          <div key={n} style={{ position: "absolute", left: 140 + i * 106, top: 780, width: 80, height: 80, borderRadius: "50%",
            background: RENK.yesil, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON,
            fontSize: 42, opacity: al, transform: `scale(${sc})`, boxShadow: "0 8px 22px rgba(48,40,34,0.18)" }}>{n}</div>
        );
      })}
    </>
  );
};

export default S44;
