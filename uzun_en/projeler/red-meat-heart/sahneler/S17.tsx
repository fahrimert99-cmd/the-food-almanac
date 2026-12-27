// Sahne 17 — bölüm kartı: yağ, tuz ve kolesterol (PART 2).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/19", kirp: [120, 250, 1140, 1015] },
  { gorsel: "tam/18", kirp: [100, 210, 1160, 1005] },
  { gorsel: "tam/20", kirp: [110, 230, 1130, 995] },
];

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "LDL"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "12px 32px", whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep }}>
        LDL · OFTEN CALLED “BAD” CHOLESTEROL
      </div>
    </>
  );
};

export default S17;
