// Sahne 34 — bölüm kartı: mağazada sade, aromalı, Yunan.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/35", kirp: [960, 180, 1900, 885] },
  { gorsel: "tam/38", kirp: [140, 150, 1140, 900] },
  { gorsel: "tam/33", kirp: [420, 430, 980, 950] },
];

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "choice"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`, borderRadius: 999,
        padding: "10px 28px 10px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: RENK.murekkep }}>
        <span style={{ width: 20, height: 20, borderRadius: "50%", background: RENK.yesil }} />
        YOUR CHOICE
      </div>
    </>
  );
};

export default S34;
