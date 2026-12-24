// Sahne 18 — bölüm kartı: "Powder without training" (PART 2).
import React from "react";
import { BolumKarti, INTER, Ikon, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/22", kirp: [460, 180, 1360, 855] },
  { gorsel: "tam/21", kirp: [120, 260, 1180, 1055] },
  { gorsel: "tam/23", kirp: [180, 450, 680, 825] },
];

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(1, "powder"), metin: "POWDER", ad: "onay" as const, renk: RENK.yesil, x: 170 },
    { bas: K(1, "don't train"), metin: "TRAINING", ad: "carpi" as const, renk: RENK.mercan, x: 500 },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {ogeler.map((o) => (
        <React.Fragment key={o.metin}>
          <Ikon t={t} bas={o.bas} ad={o.ad} x={o.x} y={830} boyut={72} zemin={o.renk} />
          <div style={{ position: "absolute", left: o.x + 52, top: 810, opacity: eout(ilerle(t, o.bas, 0.4)), fontFamily: INTER,
            fontWeight: 800, fontSize: 32, letterSpacing: 2, color: RENK.lacivert }}>{o.metin}</div>
        </React.Fragment>
      ))}
    </>
  );
};

export default S18;
