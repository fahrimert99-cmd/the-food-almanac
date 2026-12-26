// Sahne 9 — bölüm kartı: 47.000 erkek (PART 1).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/10", kirp: [500, 40, 1200, 565] },
  { gorsel: "tam/12", kirp: [230, 330, 1030, 930] },
  { gorsel: "tam/11", kirp: [60, 250, 1060, 1000] },
];

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Harvard"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999,
        padding: "12px 30px 12px 22px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: RENK.lacivert }}>
        <span style={{ width: 18, height: 18, borderRadius: "50%", background: RENK.altin }} />
        HARVARD RESEARCHERS
      </div>
    </>
  );
};

export default S09;
