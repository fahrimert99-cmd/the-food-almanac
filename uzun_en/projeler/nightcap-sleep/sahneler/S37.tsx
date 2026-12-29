// Sahne 37 — bölüm kartı: alkol ve ilaçlar.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "medicine cabinet"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/38", kirp: [120, 270, 920, 870] },
        { gorsel: "tam/39", kirp: [320, 180, 1540, 1095] },
        { gorsel: "tam/42", kirp: [20, 90, 1140, 930] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 770, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="YOUR MEDICINE CABINET" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S37;
