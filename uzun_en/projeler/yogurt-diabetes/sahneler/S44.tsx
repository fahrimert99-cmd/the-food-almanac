import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Sahne 44 — bölüm kartı: beş pratik ipucu.
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/45", kirp: [420, 140, 1500, 950] },
  { gorsel: "tam/46", kirp: [480, 240, 1440, 960] },
  { gorsel: "tam/48", kirp: [520, 80, 1640, 920] },
];

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 22 }}>
        {[1, 2, 3, 4, 5].map((n) => {
          const [sc, al] = pop(t, K(0, "five") + (n - 1) * 0.16, 0.45);
          return (
            <div key={n} style={{ transform: `scale(${sc})`, opacity: al, width: 76, height: 76, borderRadius: "50%", background: RENK.koyuYesil,
              color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 40 }}>{n}</div>
          );
        })}
      </div>
    </>
  );
};

export default S44;
