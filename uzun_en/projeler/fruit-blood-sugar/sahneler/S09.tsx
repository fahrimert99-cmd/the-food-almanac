// Sahne 9 — bölüm kartı: büyük çalışma.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/10", kirp: [1020, 440, 1740, 980] },
  { gorsel: "tam/12", kirp: [320, 200, 1400, 1010] },
  { gorsel: "tam/11", kirp: [60, 60, 1060, 810] },
];

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Harvard"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`,
        borderRadius: 999, padding: "10px 30px 10px 20px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2,
        color: RENK.lacivert, whiteSpace: "nowrap" }}>
        <span style={{ width: 20, height: 20, borderRadius: "50%", background: RENK.altin }} />
        HARVARD RESEARCHERS
      </div>
    </>
  );
};

export default S09;
