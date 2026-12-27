// Sahne 49 — bölüm kartı: nasıl kullanılır.
import React from "react";
import { BolumKarti, RENK, SP, INTER, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/50", kirp: [140, 330, 1020, 990] },
  { gorsel: "tam/51", kirp: [100, 170, 960, 815] },
  { gorsel: "tam/53", kirp: [80, 100, 1040, 820] },
];

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 22 }}>
        {[1, 2, 3, 4].map((n, i) => {
          const [sc, al] = pop(t, K(1, "Four") + i * 0.18, 0.45);
          return (
            <div key={n} style={{ width: 72, height: 72, borderRadius: "50%", background: RENK.yesil, color: "#fff", display: "flex",
              alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 32, transform: `scale(${sc})`, opacity: al }}>{n}</div>
          );
        })}
      </div>
    </>
  );
};

export default S49;
