// Sahne 30 — bölüm kartı: lif ve beslenmenin bütünü (PART 5).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/31", kirp: [40, 260, 1080, 1040] },
  { gorsel: "tam/32", kirp: [470, 190, 1430, 910] },
  { gorsel: "tam/34", kirp: [130, 180, 1170, 960] },
];

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "especially fiber"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`, borderRadius: 999,
        padding: "10px 30px 10px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.murekkep,
        whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
        <span style={{ width: 22, height: 22, borderRadius: "50%", background: RENK.yesil }} />
        ESPECIALLY FIBER
      </div>
    </>
  );
};

export default S30;
