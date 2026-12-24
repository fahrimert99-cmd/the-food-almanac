// Sahne 7 — yağın çoğu doymamış (zeytinyağındaki tür); yalnızca ~3 g doymuş.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(0, "olive oil")} capa={[660, 640]} konum={[260, 340]} metin="OLIVE OIL" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "unsaturated") - 0.1} satirlar={["MOSTLY", "UNSATURATED"]} x={1840} y={190} boyut={92} hiza="sag" />
      <VurguRozet t={t} bas={K(1, "3 grams")} x={270} y={460} vurgu="≈ 3 g" not="saturated fat" genislik={360} />
      <Not t={t} bas={K(1, "varies")} metin="varies by brand" x={270} y={690} hiza="orta" genislik={400} boyut={34} />
    </>
  );
};

export default S07;
