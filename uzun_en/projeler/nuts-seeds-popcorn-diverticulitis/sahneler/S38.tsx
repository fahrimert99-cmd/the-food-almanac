// Sahne 38 — bölüm kartı: "During a flare" (PART 6).
import React from "react";
import { BolumKarti, IkonYol, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/39", kirp: [340, 260, 1220, 920] },
  { gorsel: "tam/40", kirp: [1000, 440, 1680, 950] },
  { gorsel: "tam/41", kirp: [80, 150, 1080, 900] },
];

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "call to your doctor"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 16, opacity: al,
        transform: `scale(${sc})`, transformOrigin: "0% 50%", background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`,
        borderRadius: 999, padding: "10px 30px 10px 12px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2,
        color: RENK.murekkep, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
        <span style={{ width: 44, height: 44, borderRadius: "50%", background: RENK.mercan, display: "flex", alignItems: "center",
          justifyContent: "center" }}><IkonYol ad="uyari" boyut={30} renk="#fff" kalinlik={5} /></span>
        CALL YOUR DOCTOR
      </div>
    </>
  );
};

export default S38;
