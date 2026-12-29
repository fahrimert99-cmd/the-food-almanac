// Sahne 36 — bölüm kartı: "The salt in the carton" (PART 5).
import React from "react";
import { BolumKarti, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

// Kusursuz 4:3 kırpımlar (39'da ölçü kabındaki sahte sayılar dışarıda: yalnızca tuz ve karton)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/37", kirp: [220, 380, 1100, 1040] },
  { gorsel: "tam/40", kirp: [300, 380, 1140, 1010] },
  { gorsel: "tam/39", kirp: [990, 420, 1630, 900] },
];

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(0, "not lead") - 0.05, 0.5);
  const pCiz = eout(ilerle(t, K(0, "lead"), 0.4));
  const [s2, a2] = pop(t, K(1, "salt"), 0.55);
  const hap: React.CSSProperties = { position: "relative", background: RENK.kagitAcik, borderRadius: 999, padding: "12px 34px",
    fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 2, whiteSpace: "nowrap" };
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 28 }}>
        <div style={{ ...hap, transform: `scale(${s1})`, opacity: a1, color: RENK.gri, border: `3px solid ${RENK.gri}` }}>
          LEAD
          <span style={{ position: "absolute", left: 26, top: "50%", height: 5, width: `calc((100% - 52px) * ${pCiz})`, background: RENK.mercan }} />
        </div>
        <div style={{ ...hap, transform: `scale(${s2})`, opacity: a2, color: "#fff", background: RENK.mercan, border: `3px solid ${RENK.mercan}` }}>SALT</div>
      </div>
    </>
  );
};

export default S36;
