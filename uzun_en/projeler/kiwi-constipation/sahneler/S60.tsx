// Sahne 60 — kapanış kartı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop, sol } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/59", kirp: [300, 100, 1260, 820] },
  { gorsel: "tam/57", kirp: [480, 160, 1480, 910] },
];

const S60: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSon = K(2, "See you");
  const hap = (bas: number, bitis: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0% 50%",
        opacity: al * sol(t, bitis, 0.3), whiteSpace: "nowrap", background: renk, color: "#fff", borderRadius: 999,
        padding: "14px 40px", fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 3,
        boxShadow: "0 8px 22px rgba(48,40,34,0.18)" }}>{metin}</div>
    );
  };
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {hap(K(0, "subscribe"), tSon - 0.3, "SUBSCRIBE", RENK.mercan)}
      {hap(tSon, 1e9, "SEE YOU IN THE NEXT ONE", RENK.koyuYesil)}
    </>
  );
};

export default S60;
