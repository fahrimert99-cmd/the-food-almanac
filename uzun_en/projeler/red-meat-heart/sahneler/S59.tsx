// Sahne 59 — kapanış kartı: abone ol çağrısı, sonda veda.
import React from "react";
import { BolumKarti, INTER, MARKA, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/56", kirp: [1030, 240, 1750, 780] },
  { gorsel: "tam/57", kirp: [270, 240, 1070, 840] },
  { gorsel: "tam/58", kirp: [230, 130, 1070, 760] },
];

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const veda = K(2, "See you");
  const son = t >= veda;
  const [sc, al] = pop(t, son ? veda : K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: son ? RENK.koyuYesil : RENK.mercan, color: "#fff", borderRadius: 999, padding: "16px 38px", whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 2, boxShadow: "0 8px 22px rgba(48,40,34,0.20)" }}>
        {son ? "SEE YOU IN THE NEXT ONE" : `SUBSCRIBE · ${MARKA.ad.toUpperCase()}`}
      </div>
    </>
  );
};

export default S59;
