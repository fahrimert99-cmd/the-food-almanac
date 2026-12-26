// Sahne 56 — kapanış kartı: kart + altında abone ol hapı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/55", kirp: [170, 240, 970, 840] },
  { gorsel: "tam/54", kirp: [240, 330, 920, 840] },
  { gorsel: "tam/53", kirp: [460, 110, 1460, 860] },
];

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.55);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "16px 44px", fontFamily: INTER, fontWeight: 800,
        fontSize: 36, letterSpacing: 4, boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S56;
