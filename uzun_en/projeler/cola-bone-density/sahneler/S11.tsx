// Sahne 11 — bölüm kartı: Framingham bulguları (PART 2).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/14", kirp: [240, 240, 1240, 990] },
  { gorsel: "tam/16", kirp: [180, 60, 980, 660] },
  { gorsel: "tam/13", kirp: [960, 60, 1800, 690] },
];

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Framingham"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.koyuYesil}`, borderRadius: 999,
        padding: "10px 28px 10px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>
        <span style={{ width: 18, height: 18, borderRadius: "50%", background: RENK.koyuYesil }} />
        FRAMINGHAM, MASSACHUSETTS
      </div>
    </>
  );
};

export default S11;
