import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Bölüm kartı: etiket
const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "label"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/12", kirp: [400, 90, 1600, 990] },
        { gorsel: "tam/13", kirp: [0, 60, 1267, 1010] },
        { gorsel: "tam/14", kirp: [0, 40, 1333, 1040] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        border: `4px solid ${RENK.altin}`, background: "#FCF8EC", borderRadius: 18, padding: "12px 30px", fontFamily: INTER,
        fontWeight: 800, fontSize: 32, letterSpacing: 3, color: RENK.lacivert }}>READ THE LABEL</div>
    </>
  );
};

export default S11;
