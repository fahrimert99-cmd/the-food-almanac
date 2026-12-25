// Sahne 32 — bölüm kartı: "The honest part" (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// 33: kavanoz rafı; 36: paralar ve kavanoz; 39: steteskop ve defter
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/33", kirp: [120, 330, 960, 960] },
  { gorsel: "tam/36", kirp: [420, 120, 1530, 952] },
  { gorsel: "tam/39", kirp: [0, 0, 960, 720] },
];

const SORULAR = [
  { ifade: "solid", metin: "EVIDENCE?" },
  { ifade: "who paid", metin: "FUNDING?" },
  { ifade: "arthritis experts", metin: "EXPERTS?" },
];

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 20 }}>
        {SORULAR.map((o) => {
          const [sc, al] = pop(t, K(1, o.ifade), 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`,
              borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2,
              color: RENK.murekkep, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{o.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S32;
