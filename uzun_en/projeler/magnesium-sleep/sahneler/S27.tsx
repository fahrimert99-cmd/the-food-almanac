// Sahne 27 — bölüm kartı: magnezyum glisinat (PART 4).
import React from "react";
import { BolumKarti, IkonYol, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// 30: yalnızca mercek (fazla sap kırpım dışında)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/28", kirp: [150, 130, 1110, 850] },
  { gorsel: "tam/30", kirp: [227, 80, 853, 550] },
  { gorsel: "tam/31", kirp: [350, 260, 963, 720] },
];

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "tested"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.koyuYesil}`, borderRadius: 999,
        padding: "10px 30px 10px 20px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep }}>
        <IkonYol ad="soru" boyut={38} renk={RENK.koyuYesil} />
        WHAT HAS BEEN TESTED?
      </div>
    </>
  );
};

export default S27;
