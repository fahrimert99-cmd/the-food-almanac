// Sahne 59 — kapanış kartı: bademli görseller ve abone hapı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/33", kirp: [400, 130, 1560, 1000] },
  { gorsel: "tam/57", kirp: [450, 260, 1530, 1070] },
  { gorsel: "tam/56", kirp: [420, 200, 1460, 980] },
];

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAbone = K(0, "subscribe"), tSon = K(2, "See you");
  // tek öğe: "See you" anında yazısı değişir
  const son = t >= tSon;
  const [sc, al] = pop(t, son ? tSon : tAbone, 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 770, display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap",
        transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al, background: son ? RENK.koyuYesil : RENK.mercan,
        borderRadius: 999, padding: "16px 40px", fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 3, color: "#fff",
        boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>
        {son ? "SEE YOU IN THE NEXT ONE" : "SUBSCRIBE"}
      </div>
    </>
  );
};

export default S59;
