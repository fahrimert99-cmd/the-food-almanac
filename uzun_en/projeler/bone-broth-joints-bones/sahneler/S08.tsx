// Sahne 8 — bölüm kartı: fincandan ekleme (PART 1).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/09", kirp: [620, 260, 1280, 755] },
  { gorsel: "tam/10", kirp: [720, 270, 1360, 750] },
  { gorsel: "tam/12", kirp: [180, 80, 1180, 830] },
];

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(0, "knees") - 0.05, 0.5);
  const [s2, a2] = pop(t, K(1, "not how digestion"), 0.5);
  const hap = (sc: number, al: number, renk: string): React.CSSProperties => ({
    transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${renk}`,
    borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5,
    color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)",
  });
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, display: "flex", gap: 20 }}>
        <div style={hap(s1, a1, RENK.altin)}>STRAIGHT TO YOUR KNEES?</div>
        <div style={hap(s2, a2, RENK.mercan)}>NOT QUITE</div>
      </div>
    </>
  );
};

export default S08;
