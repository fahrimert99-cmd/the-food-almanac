// Sahne 12 — bölüm kartı: yaşlı yetişkinler (Kyoto).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/14", kirp: [330, 250, 1490, 1120] },
  { gorsel: "tam/13", kirp: [200, 260, 1000, 860] },
  { gorsel: "tam/16", kirp: [110, 200, 1070, 920] },
];

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Kyoto"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.lacivert, borderRadius: 999, padding: "14px 32px 14px 22px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#fff" }}>
        <span style={{ width: 16, height: 16, borderRadius: "50%", background: RENK.altin }} />
        KYOTO, JAPAN
      </div>
    </>
  );
};

export default S12;
