// Sahne 13 — bölüm kartı: ilk test (PART 2).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// ceviz kâsesi (takvim ve sahte yazı dışarıda), terazi kefesi, patlamış mısır kâsesi
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/14", kirp: [862, 310, 1082, 475] },
  { gorsel: "tam/15", kirp: [320, 360, 820, 735] },
  { gorsel: "tam/16", kirp: [320, 180, 1600, 1080] },
];

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(0, "Lisa Strate"), metin: "LED BY LISA STRATE", renk: RENK.altin },
    { bas: K(0, "male health"), metin: "MALE HEALTH PROFESSIONALS", renk: RENK.yesil },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
              <Hap metin={o.metin} renk={o.renk} boyut={28} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S13;
