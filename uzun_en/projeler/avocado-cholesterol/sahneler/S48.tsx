// Sahne 48 — diyaliz: diyetisyen planı; avokado ilacın yerini tutmaz.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, sol, pop } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.15;
  const [sc, al] = pop(t, K(1, "never"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1800])}>
        <Etiket t={t} bas={K(0, "kidney dietitian's plan")} bitis={cikis} capa={[900, 760]} konum={[1230, 420]} metin="DIETITIAN'S PLAN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "your doctor")} capa={[575, 720]} konum={[320, 420]} metin="YOUR DOCTOR" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "on dialysis")} bitis={cikis} satirlar={["ON DIALYSIS?"]} x={960} y={200} boyut={110} hiza="orta" />
      <Not t={t} bas={K(0, "type of treatment")} bitis={cikis} metin="Needs differ by type of treatment" x={960} y={290} hiza="orta" genislik={900} boyut={40} />
      <BaslikBlok t={t} bas={K(1, "never")} satirlar={["NOT A REPLACEMENT"]} x={960} y={200} boyut={104} hiza="orta" renkler={[RENK.mercan]} />
      <Not t={t} bas={K(1, "your doctor")} metin="for cholesterol medicine your doctor prescribed" x={960} y={290} hiza="orta" genislik={1100} boyut={40} />
    </>
  );
};

export default S48;
