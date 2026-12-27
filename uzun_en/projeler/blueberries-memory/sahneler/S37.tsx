// Sahne 37 — bölüm kartı: olası mekanizmalar (PART 5).
import React from "react";
import { BolumKarti, INTER, Ikon, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/38", kirp: [130, 140, 1050, 830] },
  { gorsel: "tam/39", kirp: [1180, 420, 1750, 848] },
  { gorsel: "tam/40", kirp: [1010, 470, 1550, 875] },
];

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = K(1, "less certain");
  const [sc, al] = pop(t, b, 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <Ikon t={t} bas={b} ad="soru" x={180} y={800} boyut={80} zemin={RENK.altin} />
      <div style={{ position: "absolute", left: 244, top: 772, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert, whiteSpace: "nowrap" }}>LESS CERTAIN</div>
    </>
  );
};

export default S37;
