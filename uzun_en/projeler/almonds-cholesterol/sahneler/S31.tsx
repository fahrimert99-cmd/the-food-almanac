// Sahne 31 — bölüm kartı: kanıtın sınırları (PART 5).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/32", kirp: [80, 520, 800, 1060] },
  { gorsel: "tam/33", kirp: [480, 150, 1480, 900] },
  { gorsel: "tam/34", kirp: [560, 110, 1560, 860] },
];

const S31: React.FC<SP> = ({ t, s }) => {
  const [sc, al] = pop(t, kelimeZamani(s)(1, "before you take"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 820, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="BEFORE YOU USE THE NUMBERS" renk={RENK.altin} boyut={28} />
      </div>
    </>
  );
};

export default S31;
