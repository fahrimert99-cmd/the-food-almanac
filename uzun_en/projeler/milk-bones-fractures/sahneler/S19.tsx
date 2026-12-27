// Sahne 19 — bölüm kartı: daha fazla süt ürünü sorusu.
import React from "react";
import { BolumKarti, Hap, IkonYol, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/20", kirp: [1080, 530, 1720, 1010] },
  { gorsel: "tam/22", kirp: [200, 90, 1000, 690] },
  { gorsel: "tam/23", kirp: [320, 350, 1080, 920] },
];

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "more dairy food"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, display: "flex", alignItems: "center", gap: 18,
        transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <span style={{ width: 70, height: 70, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IkonYol ad="soru" boyut={46} renk="#fff" />
        </span>
        <Hap metin="MORE DAIRY, THEN WHAT?" renk={RENK.koyuYesil} boyut={32} />
      </div>
    </>
  );
};

export default S19;
