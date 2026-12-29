// Sahne 60 — kapanış kartı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/01", kirp: [60, 220, 1180, 1060] },
  { gorsel: "tam/44", kirp: [320, 120, 1600, 1080] },
  { gorsel: "tam/53", kirp: [320, 40, 1640, 1030] },
];

const S60: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecis = K(2, "See you");
  const son = t >= gecis;
  const [sc, a] = pop(t, son ? gecis : K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 770, opacity: a, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: son ? RENK.koyuYesil : RENK.mercan, color: "#fff", borderRadius: 999, padding: "16px 44px",
        fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 3, boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>
        {son ? "SEE YOU NEXT TIME" : "SUBSCRIBE"}
      </div>
    </>
  );
};

export default S60;
