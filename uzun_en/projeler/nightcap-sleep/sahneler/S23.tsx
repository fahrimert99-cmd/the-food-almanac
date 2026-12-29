// Sahne 23 — bölüm kartı: yaş neden önemli.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Kart görselleri sonraki bölümün sahnelerinden (24, 25, 26)
const GORSELLER: { gorsel: string }[] = [{ gorsel: "tam/24" }, { gorsel: "tam/25" }, { gorsel: "tam/26" }];

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "hit harder"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "12px 34px", fontFamily: INTER, fontWeight: 800,
        fontSize: 34, letterSpacing: 4, whiteSpace: "nowrap" }}>CAN HIT HARDER</div>
    </>
  );
};

export default S23;
