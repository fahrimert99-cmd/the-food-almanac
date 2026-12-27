// Sahne 48: tek bir en iyi yağ yok
import React from "react";
import { BaslikBlok, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, Hap, pop } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSoru = K(0, "healthiest"), tYok = K(1, "No trial");
  const tC = K(2, "Canola"), tS = K(2, "soybean"), tZ = K(2, "olive"), tTat = K(2, "taste"), tYas = K(3, "not limited");
  const [sc, al] = pop(t, tYas, 0.5);
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 20, 1820])} />
      <BaslikBlok t={t} bas={tSoru} bitis={tYok - 0.4} satirlar={["HEALTHIEST OIL", "AFTER 60?"]} x={1490} y={360} boyut={104} hiza="orta" />
      <BaslikBlok t={t} bas={tYok} satirlar={s.meta.baslik!.satirlar} x={1490} y={180} boyut={116} hiza="orta" />
      <Not t={t} bas={K(1, "settled")} bitis={tC - 0.15} metin="no trial has settled it" x={1490} y={420} hiza="orta" boyut={36} genislik={700} />
      <Liste t={t} x={1310} y={420} aralik={100} boyut={44} isaret="onay" genislik={500} ogeler={[
        { bas: tC, metin: "CANOLA" }, { bas: tS, metin: "SOYBEAN" }, { bas: tZ, metin: "OLIVE" },
      ]} />
      <Not t={t} bas={tTat} metin="Pick by taste and budget" x={1490} y={735} hiza="orta" boyut={40} genislik={700} agirlik={800} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1490, top: 840, opacity: al, transform: `translateX(-50%) scale(${sc})`, whiteSpace: "nowrap" }}>
        <Hap metin="NOT ONLY OLDER-ADULT RESEARCH" renk={RENK.altin} boyut={28} />
      </div>
    </>
  );
};

export default S48;
