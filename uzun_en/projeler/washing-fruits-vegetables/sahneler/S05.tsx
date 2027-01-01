// Sahne 5 — bölüm kartı: "Germs and residues" (PART 1).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [200, 450, 1000, 1050] },
  { gorsel: "tam/07", kirp: [460, 150, 1300, 780] },
  { gorsel: "tam/08", kirp: [100, 130, 1060, 850] },
];

const HEDEFLER = [
  { cumle: 1, ifade: "germs", metin: "GERMS", renk: RENK.mercan },
  { cumle: 1, ifade: "pesticide residue", metin: "PESTICIDE RESIDUE", renk: RENK.altin },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 22 }}>
        {HEDEFLER.map((h) => {
          const [sc, al] = pop(t, K(h.cumle, h.ifade), 0.5);
          return (
            <div key={h.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 12,
              whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${h.renk}`, borderRadius: 999,
              padding: "10px 28px 10px 20px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2,
              color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
              <span style={{ width: 20, height: 20, borderRadius: "50%", background: h.renk, flex: "none" }} />
              {h.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S05;
