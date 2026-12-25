// Sahne 13 — bölüm kartı: Tufts deneyi (PART 2).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/14", kirp: [230, 220, 1030, 820] },
  { gorsel: "tam/16", kirp: [120, 240, 1040, 930] },
  { gorsel: "tam/15", kirp: [80, 310, 1180, 1135] },
];

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Tufts University"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.lacivert, borderRadius: 999, padding: "12px 34px 12px 24px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: "#fff" }}>
        <span style={{ width: 16, height: 16, borderRadius: "50%", background: RENK.altin }} />BOSTON
      </div>
    </>
  );
};

export default S13;
