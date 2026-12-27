// Sahne 47 — bölüm kartı: beş pratik adım.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/49", kirp: [820, 170, 1740, 860] },
  { gorsel: "tam/51", kirp: [80, 240, 1080, 990] },
  { gorsel: "tam/53", kirp: [200, 130, 1240, 910] },
];

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "without giving up"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, opacity: al, transformOrigin: "0 50%",
        display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`,
        borderRadius: 999, padding: "12px 30px 12px 20px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5,
        color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
        <span style={{ width: 20, height: 20, borderRadius: "50%", background: RENK.yesil }} />
        KEEP FOOD YOU ENJOY
      </div>
    </>
  );
};

export default S47;
