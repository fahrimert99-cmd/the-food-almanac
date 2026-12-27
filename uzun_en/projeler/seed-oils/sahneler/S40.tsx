// Sahne 40 — bölüm kartı: "What to cook with" (PART 5).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/41", kirp: [30, 120, 1150, 960] },
  { gorsel: "tam/44", kirp: [500, 372, 1420, 1062] },
  { gorsel: "tam/45", kirp: [150, 360, 1090, 1065] },
];

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "guidance"), 0.5);
  const [sc2, al2] = pop(t, K(1, "mixed"), 0.5);
  const hap = (renk: string): React.CSSProperties => ({
    display: "flex", alignItems: "center", gap: 12, background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999,
    padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep,
    boxShadow: "0 8px 22px rgba(48,40,34,0.14)",
  });
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 20 }}>
        <div style={{ ...hap(RENK.yesil), opacity: al, transform: `scale(${sc})` }}>THE GUIDANCE</div>
        <div style={{ ...hap(RENK.altin), opacity: al2, transform: `scale(${sc2})` }}>SOUNDS MIXED</div>
      </div>
    </>
  );
};

export default S40;
