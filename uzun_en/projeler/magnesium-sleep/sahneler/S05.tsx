// Sahne 5: bölüm kartı
import React from "react";
import { BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "mostly from food"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/04", kirp: [300, 340, 980, 850] },
        { gorsel: "tam/08", kirp: [440, 210, 1160, 750] },
        { gorsel: "tam/04", kirp: [1180, 420, 1780, 870] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 760, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 34px", fontFamily: "Inter", fontWeight: 800,
        fontSize: 32, letterSpacing: 2 }}>FROM OUTSIDE · MOSTLY FOOD</div>
    </>
  );
};

export default S05;
