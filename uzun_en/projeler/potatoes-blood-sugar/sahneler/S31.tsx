// Sahne 31 — cheddar GI 39; ama doymuş yağ ve tuz.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 50, 1800])}>
        <Etiket t={t} bas={K(0, "cheddar")} capa={[500, 440]} konum={[360, 210]} metin="CHEDDAR" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "butter")} capa={[920, 1000 - 240]} konum={[1020, 940 - 40]} metin="BUTTER" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "cheese")} capa={[1020, 560]} konum={[1120, 370]} metin="CHEESE" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "39")} bitis={K(1, "lower glycemic") - 0.2} vurgu="39" not="glycemic index, with cheddar" x={1580} y={380}
        genislik={440} boyut={150} renk={RENK.koyuYesil} />
      <BaslikBlok t={t} bas={K(1, "lower glycemic")} satirlar={b.satirlar} x={1860} y={260} boyut={100} hiza="sag" />
      <Liste t={t} x={1330} y={560} boyut={38} aralik={100} genislik={520} isaret="nokta" ogeler={[
        { bas: K(2, "saturated fat"), metin: "Saturated fat", renk: RENK.mercan },
        { bas: K(2, "salt"), metin: "Often lots of salt", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S31;
