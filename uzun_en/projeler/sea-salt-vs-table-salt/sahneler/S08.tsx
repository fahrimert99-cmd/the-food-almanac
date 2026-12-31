// Sahne 8 — bölüm kartı: ağırlık ve çay kaşığı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/11", kirp: [150, 240, 1150, 990] },
  { gorsel: "tam/10", kirp: [640, 480, 1420, 1065] },
  { gorsel: "tam/09", kirp: [170, 370, 930, 940] },
];

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "measuring spoon"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center",
        gap: 12, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999,
        padding: "10px 28px 10px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>
        <span style={{ width: 20, height: 20, borderRadius: "50%", background: RENK.altin }} />
        CHECK YOUR MEASURING SPOON
      </div>
    </>
  );
};

export default S08;
