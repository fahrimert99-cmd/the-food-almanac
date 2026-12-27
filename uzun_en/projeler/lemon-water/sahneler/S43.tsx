// Sahne 43 — bölüm kartı: "How to drink it" (PART 6).
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/44", kirp: [190, 130, 950, 700] },
  { gorsel: "tam/47", kirp: [190, 200, 1190, 950] },
  { gorsel: "tam/46", kirp: [140, 130, 1100, 850] },
];

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(1, "five simple ways");
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {/* beş yol: numaralı daireler */}
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 22 }}>
        {[1, 2, 3, 4, 5].map((n, i) => {
          const [sc, al] = pop(t, bas + i * 0.18, 0.45);
          return (
            <div key={n} style={{ width: 76, height: 76, borderRadius: "50%", background: RENK.koyuYesil, color: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 38,
              transform: `scale(${sc})`, opacity: al }}>{n}</div>
          );
        })}
      </div>
    </>
  );
};

export default S43;
