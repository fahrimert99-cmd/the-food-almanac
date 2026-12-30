// Sahne 56 — kapanış kartı.
import React from "react";
import { BolumKarti, Hap, MARKA, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/55", kirp: [480, 200, 1280, 800] },
  { gorsel: "tam/53", kirp: [180, 260, 960, 845] },
  { gorsel: "tam/54", kirp: [270, 420, 1070, 1020] },
];

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "subscribe"), metin: `SUBSCRIBE · ${MARKA.filigran}`, renk: RENK.mercan },
    { bas: K(2, "See you"), metin: "SEE YOU NEXT TIME", renk: RENK.yesil },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {haplar.map((h, i) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={i} style={{ position: "absolute", left: 140, top: 800 + i * 86, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
            <Hap metin={h.metin} renk={h.renk} boyut={30} />
          </div>
        );
      })}
    </>
  );
};

export default S56;
