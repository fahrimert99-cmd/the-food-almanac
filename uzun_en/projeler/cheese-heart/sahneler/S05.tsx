// Sahne 5: bölüm kartı (PART 1), doymuş yağ kaygısı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/07", kirp: [240, 270, 880, 750] },
  { gorsel: "tam/06", kirp: [150, 205, 1030, 865] },
  { gorsel: "tam/08", kirp: [110, 150, 1030, 840] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "saturated fat"), metin: "SATURATED FAT", renk: RENK.altin },
    { bas: K(0, "raise LDL"), metin: "TENDS TO RAISE LDL", renk: RENK.mercan },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 18 }}>
        {haplar.map((h, i) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <React.Fragment key={h.metin}>
              {i > 0 && <span style={{ opacity: al, fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.altin }}>→</span>}
              <div style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik,
                border: `3px solid ${h.renk}`, borderRadius: 999, padding: "10px 26px", fontFamily: INTER, fontWeight: 800,
                fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>{h.metin}</div>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

export default S05;
