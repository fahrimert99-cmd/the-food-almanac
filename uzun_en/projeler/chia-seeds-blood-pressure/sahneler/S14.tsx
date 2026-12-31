// Sahne 14 — 37 g beyaz chia ve buğday kepeği dönemleri.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "white chia")} capa={[500, 620]} konum={[900, 830]} renk={RENK.koyuYesil} metin="WHITE CHIA" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "twelve")} satirlar={b.satirlar} x={1440} y={200} boyut={112} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "37")} vurgu={b.vurgu!} not={b.not} x={1440} y={440} genislik={440} boyut={130} />
      <AdimAkisi t={t} numarali={false} x={1440} y={710} boyut={30} adimlar={[
        { bas: K(0, "twelve"), metin: "12 WEEKS CHIA", renk: RENK.yesil },
        { bas: K(0, "another"), metin: "12 WEEKS BRAN", renk: RENK.altin },
      ]} />
      <Not t={t} bas={K(1, "three")} metin="≈ 3 tablespoons of chia" x={1440} y={790} hiza="orta" genislik={700} boyut={44} agirlik={800} />
    </>
  );
};

export default S14;
