// Sahne 35: bölüm kartı, PART 6 (güvenlik).
import React from "react";
import { BolumKarti, INTER, IkonYol, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/37", kirp: [100, 150, 940, 780] },
  { gorsel: "tam/38", kirp: [80, 100, 1080, 850] },
  { gorsel: "tam/39", kirp: [120, 140, 1100, 875] },
];

const S: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "matters more"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 770, display: "flex", alignItems: "center", gap: 16, opacity: al,
        transform: `scale(${sc})`, transformOrigin: "0 50%", background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999,
        padding: "12px 30px 12px 22px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: RENK.murekkep, whiteSpace: "nowrap" }}>
        <IkonYol ad="uyari" boyut={40} renk={RENK.mercan} />
        MATTERS MOST
      </div>
    </>
  );
};

export default S;
