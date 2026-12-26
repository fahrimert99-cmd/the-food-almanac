// Sahne 18 — bölüm kartı: zamanlama.
import React from "react";
import { BolumKarti, Ikon, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// sahne 19 (yulaf), 17 (sütlü fincan), 15 (demlik)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/19", kirp: [430, 300, 1150, 840] },
  { gorsel: "tam/17", kirp: [130, 180, 970, 810] },
  { gorsel: "tam/15", kirp: [620, 130, 1220, 580] },
];

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bas = K(2, "When you drink");
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <Ikon t={t} bas={bas} ad="saat" x={180} y={800} zemin={RENK.altin} boyut={80} />
      <div style={{ position: "absolute", left: 244, top: 775, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 2, color: RENK.lacivert }}>TIMING CAN CHANGE IT</div>
    </>
  );
};

export default S18;
