// Sahne 10 — genel detoks diyetleri ≠ bir bardak limonlu su.
import React from "react";
import { BaslikBlok, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const g1 = c[1].bas - 0.2, g2 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [90, 50, 1740])} />
      <BaslikBlok t={t} bas={K(0, "detox diets")} bitis={g1} satirlar={["DETOX DIETS", "IN GENERAL"]} x={360} y={400} boyut={82} hiza="orta" />
      <BaslikBlok t={t} bas={K(0, "not one glass")} bitis={g1} satirlar={["NOT ONE", "GLASS"]} x={1600} y={400} boyut={96} hiza="orta"
        renkler={[RENK.mercan, RENK.mercan]} />
      <BaslikBlok t={t} bas={K(1, "no good")} bitis={g2} satirlar={["NO GOOD", "EVIDENCE"]} x={360} y={400} boyut={96} hiza="orta" />
      <Liste t={t} x={1320} y={370} aralik={120} boyut={40} isaret="carpi" genislik={560} ogeler={[
        { bas: K(1, "removes toxins"), bitis: g2, metin: "REMOVES TOXINS", renk: RENK.mercan },
        { bas: K(1, "cleans"), bitis: g2, metin: "CLEANS THE LIVER", renk: RENK.mercan },
      ]} />
      <BaslikBlok t={t} bas={K(2, "drink")} satirlar={["A DRINK,"]} x={360} y={470} boyut={106} hiza="orta" renkler={[RENK.koyuYesil]} />
      <BaslikBlok t={t} bas={K(2, "not a treatment")} satirlar={["NOT A", "TREATMENT"]} x={1590} y={420} boyut={96} hiza="orta" />
    </>
  );
};

export default S10;
