// Sahne 63 — kapanış kartı: abone ol → sonraki videoda görüşürüz.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/60", kirp: [240, 300, 1040, 900] },
  { gorsel: "tam/62", kirp: [700, 250, 1380, 760] },
  { gorsel: "tam/61", kirp: [300, 280, 1100, 880] },
];

const S63: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSon = K(2, "See you");
  const son = t >= tSon;
  const [sc, al] = pop(t, son ? tSon : K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: son ? RENK.koyuYesil : RENK.mercan, color: "#fff", borderRadius: 999, padding: "16px 40px",
        fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 3, whiteSpace: "nowrap" }}>
        {son ? "SEE YOU IN THE NEXT ONE" : "SUBSCRIBE"}
      </div>
    </>
  );
};

export default S63;
