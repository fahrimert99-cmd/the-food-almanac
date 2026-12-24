// Sahne 50 — böbrek hastalığı / diyet planı; kolesterol ilacı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBob = K(0, "kidney disease"), tPlan = K(0, "diet plan"), tSor = K(0, "ask your doctor"), tIlac = K(1, "Keep taking"), tDok = K(1, "unless your doctor");
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1780])}>
        <Etiket t={t} bas={K(0, "how it fits")} bitis={tIlac} capa={[1000, 770]} konum={[1180, 930]} metin="HOW IT FITS" renk={RENK.altin} />
        <Etiket t={t} bas={tIlac + 0.3} capa={[700, 480]} konum={[330, 420]} metin="CHOLESTEROL MEDICINE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={tBob} satirlar={["KIDNEY DISEASE?"]} x={1860} y={220} boyut={80} hiza="sag" bitis={tIlac - 0.3} />
      <Not t={t} bas={tPlan} metin="Or a care team diet plan?" x={1860} y={290} hiza="sag" genislik={600} bitis={tIlac - 0.3} />
      <Not t={t} bas={tSor} metin="Ask your doctor or dietitian" x={1860} y={370} hiza="sag" genislik={600} agirlik={800} renk={RENK.koyuYesil} bitis={tIlac - 0.3} />
      <BaslikBlok t={t} bas={tIlac} satirlar={["KEEP TAKING", "YOUR MEDICINE"]} x={1860} y={220} boyut={80} hiza="sag" />
      <Not t={t} bas={tDok} metin="Unless your doctor says otherwise" x={1860} y={400} hiza="sag" genislik={460} agirlik={800} />
    </>
  );
};

export default S50;
