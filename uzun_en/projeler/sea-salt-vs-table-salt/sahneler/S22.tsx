// Sahne 22 — bölüm kartı: "Is your salt iodized?" (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/24", kirp: [100, 140, 1180, 950] },
  { gorsel: "tam/30", kirp: [80, 80, 1040, 800] },
  { gorsel: "tam/25", kirp: [130, 300, 990, 945] },
];

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "iodine"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0% 50%",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "12px 38px", fontFamily: INTER, fontWeight: 800,
        fontSize: 38, letterSpacing: 6 }}>IODINE</div>
    </>
  );
};

export default S22;
