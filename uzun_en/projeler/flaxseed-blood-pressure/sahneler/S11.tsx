// Sahne 11 — bölüm kartı: "What Many Trials Show" (PART 2).
import React from "react";
import { BolumKarti, IkonYol, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Bölüm görsellerinden 4:3 kırpımlar (kâseler, kepçe, kavanoz rafı)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/12", kirp: [470, 330, 1110, 810] },
  { gorsel: "tam/13", kirp: [960, 420, 1760, 1020] },
  { gorsel: "tam/14", kirp: [80, 90, 1040, 810] },
];

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(1, "many studies"), metin: "MANY STUDIES", renk: RENK.altin },
    { bas: K(1, "steadier"), metin: "STEADIER PICTURE", renk: RENK.yesil },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 18 }}>
        {haplar.map((h, i) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <React.Fragment key={h.metin}>
              {i > 0 && <span style={{ opacity: al, display: "flex" }}><IkonYol ad="ok" boyut={44} renk={RENK.altin} /></span>}
              <div style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik,
                border: `3px solid ${h.renk}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
                fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>{h.metin}</div>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

export default S11;
