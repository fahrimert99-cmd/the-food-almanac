// Sahne 55 — kapanış kartı: abone ol, sonra "görüşürüz".
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/52", kirp: [230, 380, 890, 875] },
  { gorsel: "tam/54", kirp: [60, 160, 1000, 865] },
];

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecis = K(2, "See you");
  const son = t >= gecis;
  const [sc, al] = pop(t, son ? gecis : K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: son ? RENK.koyuYesil : RENK.mercan, color: "#fff", borderRadius: 999, padding: "18px 44px",
        fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 3, whiteSpace: "nowrap",
        boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>
        {son ? "SEE YOU IN THE NEXT ONE" : "SUBSCRIBE"}
      </div>
    </>
  );
};

export default S55;
