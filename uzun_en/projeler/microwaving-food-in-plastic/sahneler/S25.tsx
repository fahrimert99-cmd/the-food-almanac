// Sahne 25 — Bölüm kartı (PART 3): sağlık açısından ne biliyoruz.
import React from "react";
import { BolumKarti, INTER, IkonYol, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/29", kirp: [60, 60, 1380, 1050] },
  { gorsel: "tam/26", kirp: [240, 270, 1520, 1010] },
  { gorsel: "tam/30", kirp: [0, 60, 1240, 990] },
];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "harm people"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 820, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 16, background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999,
        padding: "10px 30px 10px 12px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep,
        boxShadow: "0 8px 22px rgba(48,40,34,0.14)", whiteSpace: "nowrap" }}>
        <span style={{ width: 46, height: 46, borderRadius: "50%", background: RENK.mercan, display: "flex", alignItems: "center",
          justifyContent: "center" }}><IkonYol ad="soru" boyut={30} renk="#fff" /></span>
        DOES IT HARM PEOPLE?
      </div>
    </>
  );
};

export default S25;
