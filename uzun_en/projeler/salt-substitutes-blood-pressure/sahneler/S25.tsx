// Sahne 25 — bölüm kartı: içeride iki değişim (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/26", kirp: [360, 150, 1560, 1050] },
  { gorsel: "tam/27", kirp: [60, 90, 1340, 1050] },
  { gorsel: "tam/28", kirp: [90, 320, 770, 830] },
];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(1, "two likely");
  const [sm, am] = pop(t, K(1, "reasons"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", alignItems: "center", gap: 18 }}>
        {[1, 2].map((n, i) => {
          const [sc, al] = pop(t, bas + i * 0.2, 0.5);
          return (
            <div key={n} style={{ width: 76, height: 76, borderRadius: "50%", background: RENK.koyuYesil, color: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 36,
              transform: `scale(${sc})`, opacity: al }}>{n}</div>
          );
        })}
        <div style={{ transform: `scale(${sm})`, opacity: am, fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3,
          color: RENK.lacivert }}>LIKELY REASONS</div>
      </div>
    </>
  );
};

export default S25;
