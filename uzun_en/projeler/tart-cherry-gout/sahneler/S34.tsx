// Sahne 34 — bölüm kartı: uyku (PART 6).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/36", kirp: [40, 320, 940, 995] },
  { gorsel: "tam/35", kirp: [600, 360, 1360, 930] },
  { gorsel: "tam/37", kirp: [40, 360, 960, 1050] },
];

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "bedtime drink"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 14, opacity: al,
        transform: `scale(${sc})`, transformOrigin: "0% 50%", background: RENK.lacivert, borderRadius: 999, padding: "12px 30px 12px 20px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: "#fff", whiteSpace: "nowrap" }}>
        <svg width={36} height={36} viewBox="0 0 48 48"><path d="M30 6 A19 19 0 1 0 42 32 A15 15 0 0 1 30 6 Z" fill={RENK.altinAcik} /></svg>
        A BEDTIME DRINK?
      </div>
    </>
  );
};

export default S34;
