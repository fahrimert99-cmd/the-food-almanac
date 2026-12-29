// Sahne 11 — bölüm kartı: etiket kuralları (PART 1).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/12", kirp: [470, 230, 1310, 860] },
  { gorsel: "tam/13", kirp: [120, 230, 1080, 950] },
  { gorsel: "tam/14", kirp: [880, 80, 1900, 845] },
];

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "no nitrates"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="“NO NITRATES OR NITRITES ADDED”?" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S11;
