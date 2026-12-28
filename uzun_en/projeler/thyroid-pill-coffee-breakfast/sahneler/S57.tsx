// Sahne 57 — kapanış kartı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Özet bölümünden 4:3 kırpımlar
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/54", kirp: [360, 300, 1227, 950] },
  { gorsel: "tam/55", kirp: [0, 140, 1067, 940] },
  { gorsel: "tam/56", kirp: [650, 180, 1750, 1005] },
];

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 805, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap", background: RENK.lacivert, borderRadius: 999,
        padding: "14px 36px 14px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: "#fff",
        boxShadow: "0 8px 22px rgba(48,40,34,0.18)" }}>
        <span style={{ width: 16, height: 16, borderRadius: "50%", background: RENK.altin }} />
        SUBSCRIBE
      </div>
    </>
  );
};

export default S57;
