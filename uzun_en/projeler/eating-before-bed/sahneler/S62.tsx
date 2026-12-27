// Sahne 62 — kapanış kartı; tek öğe: abone ol hapı, sonda vedaya döner.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop, sol } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/59", kirp: [30, 150, 1030, 900] },
  { gorsel: "tam/60", kirp: [100, 480, 820, 1020] },
  { gorsel: "tam/61", kirp: [340, 130, 1600, 1075] },
];

const S62: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const veda = K(2, "See you");
  const hap = (bas: number, metin: string, bitis = 1e9) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 140, top: 780, transform: `scale(${sc})`, transformOrigin: "0 50%",
        opacity: al * sol(t, bitis), background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "16px 36px",
        fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 2, whiteSpace: "nowrap" }}>{metin}</div>
    );
  };
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {hap(K(0, "subscribe"), "SUBSCRIBE FOR MORE", veda - 0.25)}
      {hap(veda, "SEE YOU IN THE NEXT ONE")}
    </>
  );
};

export default S62;
