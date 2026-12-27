// Sahne 36 — bölüm kartı: günlük kalsiyum (PART 5).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/37", kirp: [80, 140, 1040, 860] },
  { gorsel: "tam/40", kirp: [150, 100, 1270, 940] },
  { gorsel: "tam/39", kirp: [1150, 340, 1890, 895] },
];

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "higher"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 16, background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`, borderRadius: 999,
        padding: "10px 30px", whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.lacivert }}>
        <span style={{ color: RENK.yesil, fontSize: 38 }}>↑</span>HIGHER FOR MANY OLDER ADULTS
      </div>
    </>
  );
};

export default S36;
