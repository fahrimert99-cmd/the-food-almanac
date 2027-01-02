// Sahne 47 — bölüm kartı: "Cook to temperature" (PART 7).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/49", kirp: [220, 430, 980, 1000] },
  { gorsel: "tam/51", kirp: [400, 260, 1200, 860] },
  { gorsel: "tam/50", kirp: [120, 240, 1080, 960] },
];

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "Food poisoning"), 0.5);
  const [sc2, al2] = pop(t, K(2, "within days"), 0.5);
  const hap = (renk: string): React.CSSProperties => ({ background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999,
    padding: "10px 26px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep,
    whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.14)" });
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ ...hap(RENK.mercan), opacity: al, transform: `scale(${sc})` }}>FOOD POISONING</div>
        <div style={{ ...hap(RENK.altin), opacity: al2, transform: `scale(${sc2})` }}>WITHIN DAYS</div>
      </div>
    </>
  );
};

export default S47;
