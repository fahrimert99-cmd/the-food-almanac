// Sahne 29 — bölüm kartı: gutu ne tedavi eder (PART 5).
import React from "react";
import { BolumKarti, INTER, IkonYol, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/30", kirp: [80, 220, 1080, 970] },
  { gorsel: "tam/31", kirp: [590, 340, 1390, 940] },
  { gorsel: "tam/32", kirp: [100, 250, 1140, 1030] },
];

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "much stronger"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 14, opacity: al,
        transform: `scale(${sc})`, transformOrigin: "0% 50%", background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`,
        borderRadius: 999, padding: "10px 28px 10px 12px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5,
        color: RENK.murekkep, whiteSpace: "nowrap" }}>
        <span style={{ width: 44, height: 44, borderRadius: "50%", background: RENK.yesil, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IkonYol ad="onay" boyut={28} renk="#fff" kalinlik={7} />
        </span>
        STRONGER EVIDENCE
      </div>
    </>
  );
};

export default S29;
