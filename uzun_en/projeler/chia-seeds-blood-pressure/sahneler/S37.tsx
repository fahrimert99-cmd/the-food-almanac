// Sahne 37 — bölüm kartı: güvenli kullanım (PART 6).
import React from "react";
import { BolumKarti, INTER, IkonYol, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// 41'deki ölçü kabının bozuk rakamları kırpım dışında
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/38", kirp: [200, 320, 800, 770] },
  { gorsel: "tam/41", kirp: [180, 420, 660, 780] },
  { gorsel: "tam/40", kirp: [960, 140, 1720, 710] },
];

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "safety detail"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`,
        borderRadius: 999, padding: "10px 28px 10px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5,
        color: RENK.murekkep, whiteSpace: "nowrap" }}>
        <IkonYol ad="uyari" boyut={40} renk={RENK.mercan} />
        SAFETY FIRST
      </div>
    </>
  );
};

export default S37;
