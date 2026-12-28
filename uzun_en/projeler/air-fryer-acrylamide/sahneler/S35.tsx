// Sahne 35 — bölüm kartı: "Golden, not brown" (PART 5).
import React from "react";
import { BolumKarti, IkonYol, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/36", kirp: [120, 80, 1240, 920] },
  { gorsel: "tam/40", kirp: [80, 200, 960, 860] },
  { gorsel: "tam/38", kirp: [140, 230, 980, 860] },
];

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "None"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`, borderRadius: 999,
        padding: "10px 28px 10px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep,
        boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
        <IkonYol ad="onay" boyut={36} renk={RENK.yesil} kalinlik={7} />
        NO NEW EQUIPMENT
      </div>
    </>
  );
};

export default S35;
