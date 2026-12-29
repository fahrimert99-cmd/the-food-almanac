// Sahne 16 — bölüm kartı: gecenin ikinci yarısı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/17", kirp: [240, 280, 1200, 1000] },
  { gorsel: "tam/18", kirp: [200, 120, 1200, 870] },
  { gorsel: "tam/21", kirp: [100, 200, 1220, 1040] },
];

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "three in the morning"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "12px 34px", fontFamily: INTER, fontWeight: 800,
        fontSize: 34, letterSpacing: 4, whiteSpace: "nowrap" }}>3 A.M. WAKE-UP</div>
    </>
  );
};

export default S16;
