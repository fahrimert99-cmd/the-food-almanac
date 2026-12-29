// Sahne 47 — güvenlik bölümü kartı.
import React from "react";
import { BolumKarti, INTER, Ikon, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

// bölümün görsellerinden kusursuz 4:3 kırpımlar (ekransız ilaç kutusu, tansiyon/ilaç sahneleri)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/48", kirp: [130, 300, 610, 660] },
  { gorsel: "tam/54", kirp: [240, 0, 1680, 1080] },
  { gorsel: "tam/53", kirp: [240, 0, 1680, 1080] },
];

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tA = K(1, "medical advice");
  const a = eout(ilerle(t, tA, 0.5));
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <Ikon t={t} bas={tA} ad="uyari" x={186} y={800} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 252, top: 778, opacity: a, fontFamily: INTER, fontWeight: 800, fontSize: 34,
        letterSpacing: 2, color: RENK.lacivert }}>BEFORE YOU START FASTING</div>
    </>
  );
};

export default S47;
