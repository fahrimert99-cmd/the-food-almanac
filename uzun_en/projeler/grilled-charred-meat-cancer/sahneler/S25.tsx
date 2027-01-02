// Sahne 25 — bölüm kartı: ızgaraya ne koyduğun (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/28", kirp: [370, 140, 1510, 995] },
  { gorsel: "tam/26", kirp: [130, 130, 970, 760] },
  { gorsel: "tam/30", kirp: [560, 120, 1360, 720] },
];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "char"), metin: "CHAR", renk: RENK.gri },
    { bas: K(1, "what kind of meat"), metin: "KIND OF MEAT", renk: RENK.mercan },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 18 }}>
        {haplar.map((h, i) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <React.Fragment key={h.metin}>
              {i > 0 && <span style={{ opacity: al, fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.gri }}>+</span>}
              <div style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${h.renk}`,
                borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5,
                color: RENK.murekkep, whiteSpace: "nowrap" }}>{h.metin}</div>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

export default S25;
