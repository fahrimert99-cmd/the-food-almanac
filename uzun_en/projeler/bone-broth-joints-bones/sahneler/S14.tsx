// Sahne 14 — bölüm kartı: kilerdeki test (PART 2).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/15", kirp: [520, 260, 1160, 740] },
  { gorsel: "tam/18", kirp: [470, 420, 1430, 1140] },
  { gorsel: "tam/17", kirp: [120, 60, 1120, 810] },
];

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(0, "deliver it"), 0.5);
  const [s2, a2] = pop(t, K(1, "Australian researchers"), 0.5);
  const hap = (sc: number, al: number, renk: string): React.CSSProperties => ({
    transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${renk}`,
    borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5,
    color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)",
  });
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 20 }}>
        <div style={hap(s1, a1, RENK.altin)}>CAN IT DELIVER?</div>
        <div style={hap(s2, a2, RENK.koyuYesil)}>AUSTRALIAN RESEARCHERS</div>
      </div>
    </>
  );
};

export default S14;
